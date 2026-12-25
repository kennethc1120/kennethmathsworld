import assert from "node:assert/strict";
import {
  AUTO_NEXT_ROUND_MS,
  BUMP_COOLDOWN_MS,
  HOST_SETTLE_FAILOVER_MS,
  MAX_BUMP_IMPULSE,
  MAX_PLAYERS,
  RoomEngine,
  SNAP_INTERVAL_MS,
} from "../src/room-engine.ts";

let t = 1_700_000_000_000;
const engine = new RoomEngine("8888", null);

// 1) 30 humans join, 31st rejected
for (let i = 1; i <= MAX_PLAYERS; i++) {
  const r = engine.handleJoin(`u${i}`, `Student ${i}`, 0x56ccf2, i === 1, ["obstacle_race", "tile_fall", "red_light"], t + i);
  assert.equal(r.ok, true, `player ${i} should join`);
}
const r31 = engine.handleJoin("u31", "Overflow", 0xff0000, false, null, t + 50);
assert.equal(r31.ok, false);
assert.equal(r31.error, "room_full");
assert.equal(engine.meta.hostId, "u1");
console.log("✅ 30-player cap & 31st rejection verified");

// 2) Non-host cannot start match; host can
assert.equal(engine.handleStartMatch("u2", null, 123, t + 100).ok, false);
const sm = engine.handleStartMatch("u1", ["obstacle_race", "tile_fall", "red_light"], 99999, t + 100);
assert.equal(sm.ok, true);
assert.equal(engine.meta.status, "playing");
assert.equal(engine.meta.humanUids.length, 30);
assert.equal(engine.meta.roundIdx, 0);
console.log("✅ Host start_match & 30-player humanUids broadcast verified");

// 3) Host leaves → auto-migrates hostId to u2
const leaveActs = engine.handleLeave("u1", t + 200);
assert.equal(engine.meta.hostId, "u2");
assert(leaveActs.some(a => a.broadcast && a.broadcast.type === "player_left" && a.broadcast.uid === "u1"));
assert(leaveActs.some(a => a.broadcast && a.broadcast.type === "meta" && a.broadcast.meta.hostId === "u2"));
console.log("✅ Host auto-migration verified (u1 → u2)");

// 4) Stale round packet ignored
const staleActs = engine.handleState("u3", { x: 99, z: -99, qualified: true, ri: 2 }, t + 300);
assert.equal(staleActs.length, 0);
assert.equal(engine.players.get("u3").qualified, false);
assert.equal(engine.players.get("u3").x, 0);
console.log("✅ Stale round-ID (ri) packet dropped");

// 5) Instant qualify broadcast (does NOT wait for snapshot batch!)
const qActs = engine.handleState("u3", { x: 0, y: 0, z: -152, vx: 0, vz: -9, alive: true, qualified: true, qt: 18.4, ri: 0 }, t + 400);
const ev = qActs.find(a => a.broadcast && a.broadcast.type === "event" && a.broadcast.event === "qualified");
assert(ev, "qualified event must fire immediately");
assert.equal(ev.broadcast.uid, "u3");
assert.equal(ev.broadcast.roundIdx, 0);
assert.equal(ev.broadcast.isFinal, false);
console.log("✅ Instant qualified event broadcast verified");

// 6) Batched 15Hz snapshot compression
engine.handleState("u4", { x: 1.2, y: 0, z: -50.3, vx: 0.4, vz: -8.9, ri: 0 }, t + 410);
assert.equal(engine.flushSnapshot(t + 410, false) !== null, true, "first snap flushes immediately");
engine.handleState("u4", { x: 1.3, y: 0, z: -51.1, vx: 0.4, vz: -8.9, ri: 0 }, t + 420);
assert.equal(engine.flushSnapshot(t + 420, false), null, "throttled before 65ms");
const snap = engine.flushSnapshot(t + 420 + SNAP_INTERVAL_MS, false);
assert(snap && snap.type === "snap" && Array.isArray(snap.p.u4) && snap.p.u4.length === 13);
console.log("✅ 15 Hz compact 13-tuple snapshot batching verified");

// 7) Active bump: targeted impulse, impulse clamping, freeze relay, and cooldown enforcement
const b1 = engine.handleBump("u4", { targetUid: "u5", ix: 99, iz: 0, freeze: 1, ri: 0 }, t + 1000);
const hitMsg = b1.find(a => a.sendTo === "u5" && a.broadcast?.type === "bumped");
assert(hitMsg, "victim must receive direct bumped message");
assert.equal(hitMsg.broadcast.ix, MAX_BUMP_IMPULSE, "impulse must be clamped");
assert.equal(hitMsg.broadcast.freeze, 1, "freeze flag must be forwarded");
assert(b1.some(a => !a.sendTo && a.broadcast?.type === "bump_fx"), "bump_fx must broadcast");
const b2 = engine.handleBump("u4", { targetUid: "u5", ix: 10, iz: 0, ri: 0 }, t + 1000 + 500);
assert.equal(b2.length, 0, "bump during cooldown must be ignored");
const b3 = engine.handleBump("u4", { targetUid: "u5", ix: 10, iz: 0, ri: 0 }, t + 1000 + BUMP_COOLDOWN_MS + 10);
assert(b3.length === 2, "bump allowed after cooldown");
console.log("✅ Bump delivery, impulse clamp & cooldown verified");

// 8) Non-host round_done_hint failover if host sleeps > 1.8s + auto next round > 6.2s
const hintAt = t + 2000;
engine.handleRoundResult("u3", { roundIdx: 0, qualified: ["u3", "u4", "u5"] }, hintAt, true);
assert.equal(engine.meta.result, null, "should wait for host initially");
assert.equal(engine.checkPendingSettle(hintAt + 500).length, 0);
const settled = engine.checkPendingSettle(hintAt + HOST_SETTLE_FAILOVER_MS + 10);
assert(settled.length === 1 && engine.meta.result && engine.meta.result.roundIdx === 0);
assert.deepEqual(engine.meta.result.qualified, ["u3", "u4", "u5"]);
console.log("✅ Host failover settlement (1.8s) verified");

const advAt = hintAt + HOST_SETTLE_FAILOVER_MS + 10 + AUTO_NEXT_ROUND_MS + 10;
const advanced = engine.checkPendingSettle(advAt);
assert(advanced.length === 1 && engine.meta.roundIdx === 1 && engine.meta.result === null);
console.log("✅ Auto next-round advancement (6.2s) verified");

// 9) Spectators stay alive:false on Round 2 start → NO fake eliminated events!
assert.equal(engine.players.get("u6").alive, false, "unqualified player must remain alive:false");
const specState = engine.handleState("u6", { alive: false, qualified: false, ri: 1 }, advAt + 100);
assert.equal(specState.some(a => a.broadcast?.type === "event" && a.broadcast?.event === "eliminated"), false, "no fake eliminated event for spectators");
console.log("✅ Spectator alive:false & zero fake eliminated events verified");

// 10) Batch multi-target bump delivers to up to 4 victims in one cooldown + includes freeze in bump_fx
const batchRes = engine.handleBump("u3", {
  targets: [
    { uid: "u4", ix: 18, iz: 0 },
    { uid: "u5", ix: 0, iz: 18 },
    { uid: "u6", ix: -18, iz: 0 },
    { uid: "u7", ix: 0, iz: -18 },
    { uid: "u8", ix: 12, iz: 12 },
  ],
  freeze: 1,
  ri: 1,
}, advAt + 5000);
const bumpedTargets = batchRes.filter(a => a.broadcast?.type === "bumped").map(a => a.sendTo);
assert.deepEqual(bumpedTargets, ["u4", "u5", "u6", "u7"], "batch bump must hit up to 4 targets");
const fxList = batchRes.filter(a => a.broadcast?.type === "bump_fx");
assert.equal(fxList.length, 4);
assert(fxList.every(a => a.broadcast.freeze === 1), "bump_fx must carry freeze flag");
console.log("✅ Batch multi-target bump (max 4) & freeze flag in bump_fx verified");

// 11) Round 3 commit sets status=finished and broadcasts official result
const r2Settle = engine.handleRoundResult("u2", { roundIdx: 1, qualified: ["u3", "u4"] }, advAt + 6000, false);
assert.equal(r2Settle.length, 1);
const r3Start = engine.handleNextRound("u2", { roundIdx: 2, roundSeed: 555 }, advAt + 12500);
assert.equal(r3Start.length, 1);
const r3Fin = engine.handleRoundResult("u2", { roundIdx: 2, qualified: ["u3"] }, advAt + 18000, false);
const r3Meta = r3Fin.find(a => a.broadcast?.type === "meta")?.broadcast?.meta;
assert.equal(r3Meta?.status, "finished");
assert.deepEqual(r3Meta?.result?.qualified, ["u3"]);
console.log("✅ Round 3 finished status + official winner broadcast verified");

// 12) Lobby update_skin updates 32-bit packed skin & broadcasts roster; ignored during playing
const skinEng = new RoomEngine("9999", null);
skinEng.handleJoin("s1", "A", 0x56ccf2, true, ["tile_fall", "red_light", "obstacle_race"], t + 1);
skinEng.handleJoin("s2", "B", 0xffd166, false, null, t + 2);
const packedNewSkin = 0xb5ffd166 >>> 0;
const skActs = skinEng.handleUpdateSkin("s1", packedNewSkin, t + 3);
assert.equal(skActs.length, 1);
assert.equal(skActs[0].broadcast?.type, "roster");
assert.equal(skActs[0].broadcast?.players?.s1?.color, packedNewSkin);
skinEng.handleStartMatch("s1", null, 42, t + 4);
const skIgnored = skinEng.handleUpdateSkin("s1", 0x11223344, t + 5);
assert.equal(skIgnored.length, 0);
assert.equal(skinEng.players.get("s1").color, packedNewSkin);
console.log("✅ Lobby update_skin broadcast & playing-state lock verified");

// 13) handleState clamps extreme coordinates / negative qt & filters invalid bullet_duel ba
skinEng.handleState("s2", { x: 1e9, y: -1e9, z: NaN, vx: 9999, vz: -9999, qt: -999, tp: -50, jw: 9999, sc: 9e9, ba: "1:invalid", ri: 0 }, t + 6);
const pS2 = skinEng.players.get("s2");
assert.equal(pS2.x, 260);
assert.equal(pS2.y, -80);
assert.equal(pS2.z, 0);
assert.equal(pS2.vx, 60);
assert.equal(pS2.vz, -60);
assert.equal(pS2.qt, 0);
assert.equal(pS2.tp, 0);
assert.equal(pS2.jw, 999);
assert.equal(pS2.sc, 1000000);
assert.equal(pS2.ba, "");
skinEng.handleState("s2", { ba: "2:fire", ri: 0 }, t + 7);
assert.equal(skinEng.players.get("s2").ba, "2:fire");
console.log("✅ handleState bounds clamping & ba whitelist verified");

console.log("\n🎉 ALL CLOUDFLARE ROOM ENGINE TESTS PASSED!");
