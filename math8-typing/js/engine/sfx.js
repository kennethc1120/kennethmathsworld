(function (global) {
    "use strict";

    let ctx = null;
    let muted = false;
    try { muted = localStorage.getItem("math8_mute") === "1"; } catch (_) {}

    function ensureCtx() {
        if (muted) return null;
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
        }
        if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
        }
        return ctx;
    }

    function tone(freq, endFreq, dur, type, gainVal, delay) {
        const ac = ensureCtx();
        if (!ac) return;
        const now = ac.currentTime + (delay || 0);
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = type || "triangle";
        osc.frequency.setValueAtTime(Math.max(40, freq), now);
        if (endFreq && endFreq !== freq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
        }
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainVal || 0.12, now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
    }

    function keyClick() {
        tone(680 + Math.random() * 160, 420, 0.035, "square", 0.03);
    }

    function fire(isCrit, combo) {
        const bump = Math.min(260, (combo || 0) * 18);
        if (isCrit) {
            tone(880 + bump, 220, 0.14, "sawtooth", 0.12);
            tone(1320 + bump, 1760, 0.18, "triangle", 0.1, 0.04);
        } else {
            tone(620 + bump, 190, 0.12, "sawtooth", 0.09);
            tone(920 + bump, 1240, 0.1, "triangle", 0.07, 0.03);
        }
    }

    function graze() {
        tone(420, 260, 0.14, "square", 0.1);
        tone(340, 220, 0.16, "triangle", 0.09, 0.08);
    }

    function wrong() {
        tone(190, 110, 0.18, "sawtooth", 0.11);
        tone(150, 95, 0.18, "square", 0.08, 0.06);
    }

    function bossBreak() {
        tone(520, 120, 0.25, "sawtooth", 0.14);
        tone(780, 1560, 0.24, "triangle", 0.11, 0.05);
        tone(1040, 2080, 0.3, "sine", 0.1, 0.12);
    }

    function playerHurt() {
        tone(160, 52, 0.32, "sawtooth", 0.18);
        tone(95, 48, 0.28, "square", 0.12, 0.05);
    }

    function bulletTime() {
        tone(920, 220, 0.45, "sine", 0.14);
        tone(1380, 440, 0.4, "triangle", 0.09, 0.04);
    }

    function rescue() {
        tone(523, 523, 0.1, "triangle", 0.12, 0);
        tone(659, 659, 0.1, "triangle", 0.12, 0.08);
        tone(784, 784, 0.1, "triangle", 0.12, 0.16);
        tone(1046, 1046, 0.26, "sine", 0.13, 0.24);
    }

    function stageClear() {
        const notes = [523, 659, 784, 1046];
        notes.forEach((n, idx) => tone(n, n * 1.01, 0.24, "triangle", 0.12, idx * 0.1));
    }

    function gameOver() {
        const notes = [330, 294, 262, 196];
        notes.forEach((n, idx) => tone(n, n * 0.92, 0.28, "sawtooth", 0.09, idx * 0.14));
    }

    function isMuted() { return muted; }
    function toggleMute() {
        muted = !muted;
        try { localStorage.setItem("math8_mute", muted ? "1" : "0"); } catch (_) {}
        return muted;
    }

    global.Math8 = global.Math8 || {};
    global.Math8.SFX = {
        keyClick, fire, graze, wrong, bossBreak, playerHurt,
        bulletTime, rescue, stageClear, gameOver, isMuted, toggleMute
    };
})(window);
