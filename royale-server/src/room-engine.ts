// ============================================================================
// Kenneth Mathsland 咸魚遊戲 — Cloudflare Durable Object 房間狀態機
// 純邏輯、零外部相依，供 src/index.ts (RoyaleRoom DO) 與 Node 壓力測試共用
// ============================================================================

export const MAX_PLAYERS = 30;
export const ROUND_TARGETS = [15, 7, 1];
export const BUMP_COOLDOWN_MS = 2400;
export const MAX_BUMP_IMPULSE = 24;
export const SNAP_INTERVAL_MS = 65; // ~15 Hz 打包廣播
export const HOST_SETTLE_FAILOVER_MS = 1800;
export const AUTO_NEXT_ROUND_MS = 6200;

export interface RoomPlayer {
  uid: string;
  name: string;
  color: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  alive: boolean;
  qualified: boolean;
  qt: number;
  tp: number;
  ba: string;
  jw: number;
  sc: number;
  tr: number;
  ri: number;
  updatedAt: number;
}

export interface RoomResult {
  roundIdx: number;
  qualified: string[];
  at: number;
}

export interface RoomMeta {
  code: string;
  status: "lobby" | "playing" | "finished";
  hostId: string;
  gameOrder: string[];
  matchId: number;
  humanUids: string[];
  roundIdx: number;
  roundSeed: number;
  roundStartAt: number;
  result: RoomResult | null;
  createdAt: number;
}

export interface OutboundAction {
  sendTo?: string;
  broadcast?: Record<string, unknown>;
  persistMeta?: boolean;
}

export interface PendingSettleHint {
  roundIdx: number;
  qualified: string[];
  byUid: string;
  at: number;
}

const DEFAULT_GAME_ORDER = ["tile_fall", "red_light", "obstacle_race"];

function r1(n: unknown): number {
  const v = Number(n);
  return Number.isFinite(v) ? Math.round(v * 10) / 10 : 0;
}

function clampNum(v: unknown, min: number, max: number, fallback = 0): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

const VALID_BA_RE = /^\d{1,3}:(reload_t|reload_f|block|fire)$/;

function clampStr(v: unknown, maxLen: number): string {
  return String(v || "").replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function safeGameOrder(order: unknown): string[] {
  if (!Array.isArray(order) || order.length < 1) return DEFAULT_GAME_ORDER.slice();
  const clean = order.map((x) => clampStr(x, 24)).filter(Boolean).slice(0, 3);
  return clean.length === 3 ? clean : DEFAULT_GAME_ORDER.slice();
}

export class RoomEngine {
  code: string;
  meta: RoomMeta | null;
  players: Map<string, RoomPlayer>;
  dirtyUids: Set<string>;
  lastBumpMs: Map<string, number>;
  lastSnapMs: number;
  pendingHint: PendingSettleHint | null;

  constructor(code: string, restoredMeta: RoomMeta | null = null) {
    this.code = code;
    this.meta = restoredMeta;
    this.players = new Map();
    this.dirtyUids = new Set();
    this.lastBumpMs = new Map();
    this.lastSnapMs = 0;
    this.pendingHint = null;
  }

  private resetPlayerRoundFields(p: RoomPlayer, roundIdx: number): void {
    p.alive = true;
    p.qualified = false;
    p.qt = 0;
    p.vx = 0;
    p.vz = 0;
    p.tp = 0;
    p.ba = "";
    p.jw = 0;
    p.sc = 0;
    p.tr = 0;
    p.ri = roundIdx;
  }

  private rosterPayload(): Record<string, unknown> {
    const out: Record<string, Record<string, unknown>> = {};
    for (const [uid, p] of this.players.entries()) {
      out[uid] = {
        uid,
        name: p.name,
        color: p.color,
        x: p.x,
        y: p.y,
        z: p.z,
        vx: p.vx,
        vz: p.vz,
        alive: p.alive,
        qualified: p.qualified,
        qt: p.qt,
        tp: p.tp,
        ba: p.ba,
        jw: p.jw,
        sc: p.sc,
        tr: p.tr,
        ri: p.ri,
        updatedAt: p.updatedAt,
      };
    }
    return out;
  }

  handleJoin(
    uid: string,
    name: string,
    color: number,
    createIfMissing: boolean,
    gameOrder: unknown,
    now: number
  ): { ok: boolean; error?: string; actions: OutboundAction[] } {
    const actions: OutboundAction[] = [];
    const safeUid = clampStr(uid, 48);
    const safeName = clampStr(name, 20) || "同學";
    const safeColor = Number.isFinite(Number(color)) ? Number(color) >>> 0 : 0x56ccf2;
    if (!safeUid) return { ok: false, error: "invalid_uid", actions };

    if (!this.meta) {
      if (!createIfMissing) return { ok: false, error: "room_not_found", actions };
      this.meta = {
        code: this.code,
        status: "lobby",
        hostId: safeUid,
        gameOrder: safeGameOrder(gameOrder),
        matchId: 0,
        humanUids: [],
        roundIdx: 0,
        roundSeed: 0,
        roundStartAt: 0,
        result: null,
        createdAt: now,
      };
      actions.push({ persistMeta: true });
    }

    const isExisting = this.players.has(safeUid);
    const isReconnect =
      this.meta.status === "playing" && this.meta.humanUids.includes(safeUid);

    if (this.meta.status !== "lobby" && !isReconnect && !isExisting) {
      return { ok: false, error: "room_already_playing", actions };
    }
    if (!isExisting && this.players.size >= MAX_PLAYERS) {
      return { ok: false, error: "room_full", actions };
    }

    if (!this.meta.hostId) {
      this.meta.hostId = safeUid;
      actions.push({ persistMeta: true });
    }

    const prev = this.players.get(safeUid);
    const player: RoomPlayer = prev
      ? { ...prev, name: safeName, color: safeColor, updatedAt: now }
      : {
          uid: safeUid,
          name: safeName,
          color: safeColor,
          x: 0,
          y: 0,
          z: 0,
          vx: 0,
          vz: 0,
          alive: true,
          qualified: false,
          qt: 0,
          tp: 0,
          ba: "",
          jw: 0,
          sc: 0,
          tr: 0,
          ri: this.meta.roundIdx,
          updatedAt: now,
        };
    this.players.set(safeUid, player);

    actions.push({
      sendTo: safeUid,
      broadcast: undefined,
    });
    const welcome = {
      type: "welcome",
      uid: safeUid,
      meta: this.meta,
      players: this.rosterPayload(),
      serverTime: now,
    };
    actions[actions.length - 1] = { sendTo: safeUid, broadcast: welcome };

    actions.push({
      broadcast: {
        type: "roster",
        players: this.rosterPayload(),
      },
    });
    return { ok: true, actions };
  }

  handleLeave(uid: string, now: number): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.players.has(uid)) return actions;
    this.players.delete(uid);
    this.dirtyUids.delete(uid);
    this.lastBumpMs.delete(uid);

    if (this.players.size === 0) {
      // 房間全空：重置以便同房號重開（避免殘留舊狀態）
      this.meta = null;
      this.pendingHint = null;
      this.lastSnapMs = 0;
      actions.push({ persistMeta: true });
      return actions;
    }

    actions.push({
      broadcast: {
        type: "player_left",
        uid,
        playersCount: this.players.size,
      },
    });

    if (this.meta && this.meta.hostId === uid) {
      const nextHost = this.players.keys().next().value;
      if (nextHost) {
        this.meta.hostId = nextHost;
        actions.push({
          persistMeta: true,
          broadcast: { type: "meta", meta: this.meta, serverTime: now },
        });
      }
    }
    return actions;
  }

  handleUpdateSkin(uid: string, color: unknown, now: number): OutboundAction[] {
    if (!this.meta || this.meta.status !== "lobby") return [];
    const p = this.players.get(uid);
    if (!p) return [];
    const safeColor = Number.isFinite(Number(color)) ? Number(color) >>> 0 : p.color;
    if (safeColor === p.color) return [];
    p.color = safeColor;
    p.updatedAt = now;
    return [{ broadcast: { type: "roster", players: this.rosterPayload() } }];
  }

  handleStartMatch(
    uid: string,
    gameOrder: unknown,
    roundSeed: unknown,
    now: number
  ): { ok: boolean; error?: string; actions: OutboundAction[] } {
    const actions: OutboundAction[] = [];
    if (!this.meta) return { ok: false, error: "room_not_found", actions };
    if (uid !== this.meta.hostId) return { ok: false, error: "not_host", actions };
    if (this.meta.status !== "lobby") return { ok: false, error: "already_started", actions };

    const others = Array.from(this.players.keys())
      .filter((u) => u !== this.meta!.hostId)
      .sort();
    const humanUids = [this.meta.hostId, ...others].slice(0, MAX_PLAYERS);
    const seed = Math.max(1, Math.floor(Number(roundSeed) || (now % 2147483000) + 1));

    this.meta.status = "playing";
    this.meta.gameOrder = gameOrder ? safeGameOrder(gameOrder) : this.meta.gameOrder;
    this.meta.matchId = now;
    this.meta.humanUids = humanUids;
    this.meta.roundIdx = 0;
    this.meta.roundSeed = seed;
    this.meta.roundStartAt = now + 4500;
    this.meta.result = null;
    this.pendingHint = null;
    this.dirtyUids.clear();

    for (const p of this.players.values()) {
      this.resetPlayerRoundFields(p, 0);
      p.updatedAt = now;
    }

    actions.push({
      persistMeta: true,
      broadcast: { type: "meta", meta: this.meta, serverTime: now },
    });
    return { ok: true, actions };
  }

  handleState(uid: string, msg: Record<string, unknown>, now: number): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.meta) return actions;
    const p = this.players.get(uid);
    if (!p) return actions;

    // 嚴格丟棄過期回合封包，防止換回合瞬間誤讀上一關的 qualified/alive
    if (typeof msg.ri === "number" && msg.ri !== this.meta.roundIdx) {
      return actions;
    }

    const prevQualified = p.qualified;
    const prevAlive = p.alive;

    if (typeof msg.x === "number") p.x = r1(clampNum(msg.x, -260, 260, p.x));
    if (typeof msg.y === "number") p.y = r1(clampNum(msg.y, -80, 120, p.y));
    if (typeof msg.z === "number") p.z = r1(clampNum(msg.z, -260, 260, p.z));
    if (typeof msg.vx === "number") p.vx = r1(clampNum(msg.vx, -60, 60, 0));
    if (typeof msg.vz === "number") p.vz = r1(clampNum(msg.vz, -60, 60, 0));
    if (typeof msg.alive === "boolean") p.alive = msg.alive;
    if (typeof msg.qualified === "boolean") p.qualified = msg.qualified;
    if (typeof msg.qt === "number") p.qt = r1(clampNum(msg.qt, 0, 300, 0));
    if (typeof msg.tp === "number") p.tp = Math.round(clampNum(msg.tp, 0, 100000, 0));
    if (typeof msg.ba === "string") {
      const ba = msg.ba.trim();
      if (ba === "" || VALID_BA_RE.test(ba)) p.ba = ba;
    }
    if (typeof msg.jw === "number") p.jw = Math.round(clampNum(msg.jw, 0, 999, 0));
    if (typeof msg.sc === "number") p.sc = Math.round(clampNum(msg.sc, 0, 1000000, 0));
    if (typeof msg.tr === "number") p.tr = msg.tr ? 1 : 0;
    p.ri = this.meta.roundIdx;
    p.updatedAt = now;
    this.dirtyUids.add(uid);

    // 即時播報：衝線／奪冠／淘汰不需等快照批次，20ms 內推給全房！
    if (this.meta.status === "playing") {
      if (!prevQualified && p.qualified) {
        actions.push({
          broadcast: {
            type: "event",
            event: "qualified",
            uid: p.uid,
            name: p.name,
            qt: p.qt,
            roundIdx: this.meta.roundIdx,
            isFinal: this.meta.roundIdx >= 2,
          },
        });
      }
      if (prevAlive && !p.alive && now >= (this.meta.roundStartAt || 0)) {
        actions.push({
          broadcast: {
            type: "event",
            event: "eliminated",
            uid: p.uid,
            name: p.name,
            roundIdx: this.meta.roundIdx,
          },
        });
      }
    }
    return actions;
  }

  flushSnapshot(now: number, force = false): Record<string, unknown> | null {
    if (!this.meta || this.dirtyUids.size === 0) return null;
    if (!force && now - this.lastSnapMs < SNAP_INTERVAL_MS) return null;
    const packed: Record<string, (number | string)[]> = {};
    for (const uid of this.dirtyUids) {
      const p = this.players.get(uid);
      if (!p) continue;
      packed[uid] = [
        p.x,
        p.y,
        p.z,
        p.vx,
        p.vz,
        p.alive ? 1 : 0,
        p.qualified ? 1 : 0,
        p.qt,
        p.tp,
        p.ba,
        p.jw,
        p.sc,
        p.tr,
      ];
    }
    this.dirtyUids.clear();
    this.lastSnapMs = now;
    if (Object.keys(packed).length === 0) return null;
    return {
      type: "snap",
      t: now,
      ri: this.meta.roundIdx,
      p: packed,
    };
  }

  handleBump(fromUid: string, msg: Record<string, unknown>, now: number): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.meta || this.meta.status !== "playing") return actions;
    if (typeof msg.ri === "number" && msg.ri !== this.meta.roundIdx) return actions;

    const attacker = this.players.get(fromUid);
    if (!attacker) return actions;

    const last = this.lastBumpMs.get(fromUid) || 0;
    if (now - last < BUMP_COOLDOWN_MS) return actions;

    const rawTargets: Array<{ uid: string; ix: number; iz: number }> = [];
    if (Array.isArray(msg.targets)) {
      for (const item of msg.targets) {
        if (!item || typeof item !== "object") continue;
        const rec = item as Record<string, unknown>;
        const uid = clampStr(rec.uid ?? rec.targetUid, 48);
        if (!uid) continue;
        rawTargets.push({ uid, ix: Number(rec.ix) || 0, iz: Number(rec.iz) || 0 });
      }
    } else {
      const targetUid = clampStr(msg.targetUid, 48);
      if (targetUid) {
        rawTargets.push({ uid: targetUid, ix: Number(msg.ix) || 0, iz: Number(msg.iz) || 0 });
      }
    }

    const freezeFlag = msg.freeze ? 1 : 0;
    const seen = new Set<string>();
    const validTargets: Array<{ uid: string; target: RoomPlayer; ix: number; iz: number }> = [];
    for (const entry of rawTargets) {
      if (validTargets.length >= 4) break;
      if (entry.uid === fromUid || seen.has(entry.uid)) continue;
      const target = this.players.get(entry.uid);
      if (!target) continue;
      seen.add(entry.uid);
      let ix = entry.ix;
      let iz = entry.iz;
      const mag = Math.hypot(ix, iz) || 1;
      if (mag > MAX_BUMP_IMPULSE) {
        ix = (ix / mag) * MAX_BUMP_IMPULSE;
        iz = (iz / mag) * MAX_BUMP_IMPULSE;
      }
      validTargets.push({ uid: entry.uid, target, ix: r1(ix), iz: r1(iz) });
    }

    if (validTargets.length === 0) return actions;
    this.lastBumpMs.set(fromUid, now);

    for (const { uid: targetUid, target, ix, iz } of validTargets) {
      actions.push({
        sendTo: targetUid,
        broadcast: {
          type: "bumped",
          fromUid,
          fromName: attacker.name,
          ix,
          iz,
          freeze: freezeFlag,
          ri: this.meta.roundIdx,
        },
      });
      actions.push({
        broadcast: {
          type: "bump_fx",
          x: target.x,
          y: target.y,
          z: target.z,
          fromUid,
          targetUid,
          freeze: freezeFlag,
          ri: this.meta.roundIdx,
        },
      });
    }
    return actions;
  }

  handleRoundResult(
    uid: string,
    msg: Record<string, unknown>,
    now: number,
    isHintOnly: boolean
  ): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.meta || this.meta.status !== "playing") return actions;
    const rIdx = Number(msg.roundIdx);
    if (!Number.isInteger(rIdx) || rIdx !== this.meta.roundIdx) return actions;
    if (this.meta.result && this.meta.result.roundIdx === rIdx) return actions;

    const rawQuals = Array.isArray(msg.qualified) ? msg.qualified : [];
    const qualified = rawQuals.map((x) => clampStr(x, 48)).filter(Boolean).slice(0, MAX_PLAYERS);
    if (qualified.length === 0) return actions;

    if (!isHintOnly && uid === this.meta.hostId) {
      this.commitResult(rIdx, qualified, now, actions);
      return actions;
    }

    // 非房主回報已完成：先存為 pendingHint，若房主 1.8 秒內沒回應，伺服器自動代為結算！
    if (!this.pendingHint || this.pendingHint.roundIdx !== rIdx) {
      this.pendingHint = { roundIdx: rIdx, qualified, byUid: uid, at: now };
    }
    return actions;
  }

  private commitResult(
    roundIdx: number,
    qualified: string[],
    now: number,
    actions: OutboundAction[]
  ): void {
    if (!this.meta) return;
    this.pendingHint = null;
    this.meta.result = { roundIdx, qualified, at: now };
    if (roundIdx >= 2) {
      this.meta.status = "finished";
    }
    actions.push({
      persistMeta: true,
      broadcast: { type: "meta", meta: this.meta, serverTime: now },
    });
  }

  checkPendingSettle(now: number): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.meta || this.meta.status !== "playing") return actions;

    if (
      this.pendingHint &&
      this.pendingHint.roundIdx === this.meta.roundIdx &&
      !this.meta.result &&
      now - this.pendingHint.at >= HOST_SETTLE_FAILOVER_MS
    ) {
      this.commitResult(this.pendingHint.roundIdx, this.pendingHint.qualified, now, actions);
    }

    // 若已結算且不是最終回合，房主斷線／切分頁超過 6.2 秒時伺服器自動推進下一回合
    if (
      this.meta.result &&
      this.meta.result.roundIdx === this.meta.roundIdx &&
      this.meta.roundIdx < 2 &&
      now - this.meta.result.at >= AUTO_NEXT_ROUND_MS
    ) {
      const nextIdx = this.meta.roundIdx + 1;
      const seed = Math.floor(Math.random() * 2147483000) + 1;
      this.advanceRound(nextIdx, seed, now, actions);
    }
    return actions;
  }

  private advanceRound(
    nextIdx: number,
    roundSeed: number,
    now: number,
    actions: OutboundAction[]
  ): void {
    if (!this.meta) return;
    const prevQualified =
      this.meta.result && Array.isArray(this.meta.result.qualified)
        ? new Set(this.meta.result.qualified)
        : null;
    this.meta.roundIdx = nextIdx;
    this.meta.roundSeed = Math.max(1, Math.floor(roundSeed || (now % 2147483000) + 1));
    this.meta.roundStartAt = now + 4500;
    this.meta.result = null;
    this.pendingHint = null;
    this.dirtyUids.clear();

    for (const p of this.players.values()) {
      this.resetPlayerRoundFields(p, nextIdx);
      if (prevQualified && prevQualified.size > 0 && !prevQualified.has(p.uid)) {
        p.alive = false;
      }
      p.updatedAt = now;
    }

    actions.push({
      persistMeta: true,
      broadcast: { type: "meta", meta: this.meta, serverTime: now },
    });
  }

  handleNextRound(uid: string, msg: Record<string, unknown>, now: number): OutboundAction[] {
    const actions: OutboundAction[] = [];
    if (!this.meta || this.meta.status !== "playing") return actions;
    if (uid !== this.meta.hostId) return actions;
    const nextIdx = Number(msg.roundIdx);
    if (!Number.isInteger(nextIdx) || nextIdx !== this.meta.roundIdx + 1 || nextIdx > 2) {
      return actions;
    }
    const seed = Number(msg.roundSeed) || Math.floor(Math.random() * 2147483000) + 1;
    this.advanceRound(nextIdx, seed, now, actions);
    return actions;
  }
}
