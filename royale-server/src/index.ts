// ============================================================================
// Kenneth Mathsland 咸魚遊戲 — Cloudflare Workers + Durable Objects (SQLite)
// WebSocket Hibernation 低延遲 30 人房間伺服器（香港邊緣節點 HKG）
// ============================================================================

import { DurableObject } from "cloudflare:workers";
import {
  AUTO_NEXT_ROUND_MS,
  HOST_SETTLE_FAILOVER_MS,
  RoomEngine,
  SNAP_INTERVAL_MS,
  type OutboundAction,
  type RoomMeta,
} from "./room-engine.ts";

export interface Env {
  ROYALE_ROOM: DurableObjectNamespace<RoyaleRoom>;
}

interface SocketAttachment {
  uid: string;
  name: string;
  color: number;
}

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResp(obj: unknown, status = 200): Response {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });
}

export class RoyaleRoom extends DurableObject<Env> {
  private engine: RoomEngine;
  private scheduledAlarmAt = 0;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.engine = new RoomEngine("0000", null);

    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS kv (
          k TEXT PRIMARY KEY,
          v TEXT NOT NULL
        )
      `);
      const rows = this.ctx.storage.sql
        .exec<{ v: string }>("SELECT v FROM kv WHERE k = 'meta'")
        .toArray();
      if (rows.length > 0) {
        try {
          const restored = JSON.parse(rows[0].v) as RoomMeta;
          if (restored && restored.code) {
            this.engine = new RoomEngine(restored.code, restored);
          }
        } catch {
          // ignore corrupt meta
        }
      }

      // 休眠喚醒時由 WebSocket 附件重建連線玩家清單
      const now = Date.now();
      for (const ws of this.ctx.getWebSockets()) {
        const att = ws.deserializeAttachment() as SocketAttachment | null;
        if (att && att.uid && !this.engine.players.has(att.uid)) {
          this.engine.players.set(att.uid, {
            uid: att.uid,
            name: att.name || "同學",
            color: Number(att.color) || 0x56ccf2,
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
            ri: this.engine.meta?.roundIdx || 0,
            updatedAt: now,
          });
        }
      }
    });
  }

  private persistMeta(): void {
    if (!this.engine.meta) {
      this.ctx.storage.sql.exec("DELETE FROM kv WHERE k = 'meta'");
      return;
    }
    this.ctx.storage.sql.exec(
      "INSERT OR REPLACE INTO kv (k, v) VALUES ('meta', ?)",
      JSON.stringify(this.engine.meta)
    );
  }

  private sendToUid(uid: string, payload: unknown): void {
    const raw = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets(uid)) {
      try {
        ws.send(raw);
      } catch {
        // socket closing
      }
    }
  }

  private broadcast(payload: unknown): void {
    const raw = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(raw);
      } catch {
        // socket closing
      }
    }
  }

  private applyActions(actions: OutboundAction[]): void {
    for (const act of actions) {
      if (act.persistMeta) this.persistMeta();
      if (act.sendTo && act.broadcast) {
        this.sendToUid(act.sendTo, act.broadcast);
      } else if (act.broadcast) {
        this.broadcast(act.broadcast);
      }
    }
  }

  private async scheduleNextAlarm(now: number): Promise<void> {
    let target: number | null = null;
    if (this.engine.dirtyUids.size > 0) {
      target = now + SNAP_INTERVAL_MS + 15;
    } else if (
      this.engine.pendingHint &&
      this.engine.meta &&
      !this.engine.meta.result &&
      this.engine.pendingHint.roundIdx === this.engine.meta.roundIdx
    ) {
      target = Math.max(now + 100, this.engine.pendingHint.at + HOST_SETTLE_FAILOVER_MS + 50);
    } else if (
      this.engine.meta &&
      this.engine.meta.status === "playing" &&
      this.engine.meta.result &&
      this.engine.meta.result.roundIdx === this.engine.meta.roundIdx &&
      this.engine.meta.roundIdx < 2
    ) {
      target = Math.max(now + 200, this.engine.meta.result.at + AUTO_NEXT_ROUND_MS + 50);
    }
    if (target === null) return;
    if (this.scheduledAlarmAt > now && this.scheduledAlarmAt <= target) return;
    this.scheduledAlarmAt = target;
    await this.ctx.storage.setAlarm(target);
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const code = (url.searchParams.get("code") || this.engine.code || "0000")
      .replace(/[^0-9]/g, "")
      .slice(0, 6);
    if (!this.engine.code || this.engine.code === "0000") {
      this.engine.code = code;
    }

    if (url.pathname.endsWith("/info")) {
      return jsonResp({
        ok: true,
        exists: Boolean(this.engine.meta),
        status: this.engine.meta?.status || "none",
        players: this.engine.players.size,
        serverTime: Date.now(),
      });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected Upgrade: websocket", { status: 426 });
    }

    const uid = (url.searchParams.get("uid") || "").trim().slice(0, 48);
    const name = (url.searchParams.get("name") || "同學").trim().slice(0, 20);
    const color = Number(url.searchParams.get("color")) || 0x56ccf2;
    const createIfMissing = url.searchParams.get("create") === "1";
    let gameOrder: string[] | undefined;
    const goRaw = url.searchParams.get("gameOrder");
    if (goRaw) {
      gameOrder = goRaw.split(",").filter(Boolean).slice(0, 3);
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    // 預先驗證是否可加入，拒絕時回傳 close frame
    const joinRes = this.engine.handleJoin(
      uid,
      name,
      color,
      createIfMissing,
      gameOrder,
      Date.now()
    );
    if (!joinRes.ok) {
      this.ctx.acceptWebSocket(server, [uid || "rejected"]);
      server.send(JSON.stringify({ type: "error", error: joinRes.error }));
      server.close(1008, joinRes.error || "rejected");
      return new Response(null, { status: 101, webSocket: client });
    }

    this.ctx.acceptWebSocket(server, [uid]);
    const att: SocketAttachment = { uid, name, color };
    server.serializeAttachment(att);
    this.applyActions(joinRes.actions);

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== "string") return;
    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (!att || !att.uid) return;

    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(message) as Record<string, unknown>;
    } catch {
      return;
    }

    const now = Date.now();
    const type = String(msg.type || "");

    if (type === "ping") {
      try {
        ws.send(JSON.stringify({ type: "pong", c: msg.c, s: now }));
      } catch {
        // ignore
      }
      return;
    }

    if (type === "start_match") {
      const res = this.engine.handleStartMatch(att.uid, msg.gameOrder, msg.roundSeed, now);
      if (!res.ok) {
        try {
          ws.send(JSON.stringify({ type: "error", error: res.error }));
        } catch {
          // ignore
        }
        return;
      }
      this.applyActions(res.actions);
      return;
    }

    if (type === "update_skin") {
      const actions = this.engine.handleUpdateSkin(att.uid, msg.color, now);
      const updated = this.engine.players.get(att.uid);
      if (updated) {
        att.color = updated.color;
        ws.serializeAttachment(att);
      }
      this.applyActions(actions);
      return;
    }

    if (type === "state") {
      const actions = this.engine.handleState(att.uid, msg, now);
      this.applyActions(actions);
      const snap = this.engine.flushSnapshot(now, false);
      if (snap) {
        this.broadcast(snap);
      } else {
        await this.scheduleNextAlarm(now);
      }
      return;
    }

    if (type === "bump") {
      const actions = this.engine.handleBump(att.uid, msg, now);
      this.applyActions(actions);
      return;
    }

    if (type === "round_result") {
      const actions = this.engine.handleRoundResult(att.uid, msg, now, false);
      this.applyActions(actions);
      await this.scheduleNextAlarm(now);
      return;
    }

    if (type === "round_done_hint") {
      const actions = this.engine.handleRoundResult(att.uid, msg, now, true);
      this.applyActions(actions);
      await this.scheduleNextAlarm(now);
      return;
    }

    if (type === "next_round") {
      const actions = this.engine.handleNextRound(att.uid, msg, now);
      this.applyActions(actions);
    }
  }

  async alarm(): Promise<void> {
    this.scheduledAlarmAt = 0;
    const now = Date.now();
    const snap = this.engine.flushSnapshot(now, true);
    if (snap) this.broadcast(snap);

    const actions = this.engine.checkPendingSettle(now);
    if (actions.length > 0) this.applyActions(actions);

    await this.scheduleNextAlarm(now);
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string): Promise<void> {
    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (att && att.uid) {
      const remaining = this.ctx.getWebSockets(att.uid).filter((s) => s !== ws);
      if (remaining.length === 0) {
        const actions = this.engine.handleLeave(att.uid, Date.now());
        this.applyActions(actions);
      }
    }
    try {
      ws.close(code, reason);
    } catch {
      // already closed
    }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (att && att.uid) {
      const remaining = this.ctx.getWebSockets(att.uid).filter((s) => s !== ws);
      if (remaining.length === 0) {
        const actions = this.engine.handleLeave(att.uid, Date.now());
        this.applyActions(actions);
      }
    }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (url.pathname === "/health" || url.pathname === "/") {
      const cf = (request as Request & { cf?: { colo?: string } }).cf;
      return jsonResp({
        ok: true,
        service: "mathsland-royale-ws",
        colo: cf?.colo || "dev",
        serverTime: Date.now(),
      });
    }

    const match = url.pathname.match(/^\/room\/([0-9]{4,6})(\/info)?$/);
    if (match) {
      const code = match[1];
      const stub = env.ROYALE_ROOM.getByName("room-" + code);
      const fwd = new URL(request.url);
      fwd.searchParams.set("code", code);
      return stub.fetch(new Request(fwd.toString(), request));
    }

    return jsonResp({ ok: false, error: "not_found" }, 404);
  },
};
