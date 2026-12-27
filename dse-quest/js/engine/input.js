(function () {
    "use strict";
    const DQ = window.DSEQuest;

    function createInput(canvas, camCtrl) {
        const keys = new Set();
        const state = {
            moveX: 0,
            moveY: 0,
            sprint: false,
            shield: false,
            attackJustPressed: false,
            jumpJustPressed: false,
            rollJustPressed: false,
            mathJustPressed: false,
            lockJustPressed: false,
            potionJustPressed: false,
            elixirJustPressed: false,
            interactJustPressed: false,
            camResetJustPressed: false,
            keyTurn: 0
        };

        let joyVecX = 0;
        let joyVecY = 0;
        let joySprint = false;
        let btnShield = false;
        let enabled = false;

        // 防止 iOS Safari 雙指縮放 / 雙擊放大影響操作
        document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
        document.addEventListener("gesturechange", (e) => e.preventDefault(), { passive: false });
        document.addEventListener("gestureend", (e) => e.preventDefault(), { passive: false });
        document.addEventListener("dblclick", (e) => e.preventDefault(), { passive: false });
        document.addEventListener(
            "touchmove",
            (e) => {
                if (e.touches && e.touches.length > 1) e.preventDefault();
            },
            { passive: false }
        );
        canvas.addEventListener("touchstart", (e) => { if (enabled) e.preventDefault(); }, { passive: false });
        canvas.addEventListener("contextmenu", (e) => e.preventDefault());

        // 鍵盤
        window.addEventListener("keydown", (e) => {
            if (!enabled) return;
            const code = e.code;
            if (["Space", "Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(code)) {
                e.preventDefault();
            }
            if (!keys.has(code)) {
                if (code === "Space") state.jumpJustPressed = true;
                if (code === "KeyJ") state.attackJustPressed = true;
                if (code === "KeyK") state.rollJustPressed = true;
                if (code === "KeyF") state.mathJustPressed = true;
                if (code === "KeyR") state.potionJustPressed = true;
                if (code === "KeyG") state.elixirJustPressed = true;
                if (code === "KeyE") state.interactJustPressed = true;
                if (code === "KeyV") state.camResetJustPressed = true;
                if (code === "Tab") state.lockJustPressed = true;
            }
            keys.add(code);
        });
        window.addEventListener("keyup", (e) => keys.delete(e.code));
        window.addEventListener("blur", () => keys.clear());

        // 畫布滑鼠拖拽 / 手機單指滑動轉視角 + 短按左鍵揮劍
        let activeCamId = null;
        let camLastX = 0;
        let camLastY = 0;
        let camMoved = 0;
        let camButton = 0;
        let rightDown = false;

        canvas.addEventListener("pointerdown", (e) => {
            if (!enabled) return;
            DQ.SFX.unlock();
            if (e.pointerType === "mouse" && e.button === 1) {
                e.preventDefault();
                state.camResetJustPressed = true;
                return;
            }
            if (e.pointerType === "mouse" && e.button === 2) {
                rightDown = true;
            }
            if (activeCamId !== null) return;
            activeCamId = e.pointerId;
            camLastX = e.clientX;
            camLastY = e.clientY;
            camMoved = 0;
            camButton = e.button;
            try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        });

        canvas.addEventListener("pointermove", (e) => {
            if (!enabled || e.pointerId !== activeCamId) return;
            const dx = e.clientX - camLastX;
            const dy = e.clientY - camLastY;
            camLastX = e.clientX;
            camLastY = e.clientY;
            camMoved += Math.abs(dx) + Math.abs(dy);
            const sens = e.pointerType === "touch" ? 0.0068 : 0.0052;
            camCtrl.rotate(dx * sens, dy * sens);
        });

        function endCam(e) {
            if (e.pointerType === "mouse" && e.button === 2) rightDown = false;
            if (e.pointerId !== activeCamId) return;
            // 滑鼠短按左鍵（非拖拽）直接觸發揮劍！
            if (e.pointerType === "mouse" && camButton === 0 && camMoved < 8) {
                state.attackJustPressed = true;
            }
            activeCamId = null;
            try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
        }
        canvas.addEventListener("pointerup", endCam);
        canvas.addEventListener("pointercancel", endCam);
        canvas.addEventListener("lostpointercapture", () => { activeCamId = null; rightDown = false; });

        canvas.addEventListener("wheel", (e) => {
            if (!enabled) return;
            e.preventDefault();
            camCtrl.zoom(e.deltaY * 0.006);
        }, { passive: false });

        // 手機虛擬搖桿（鎖定單一 Pointer ID）
        const joyZone = document.getElementById("joy-zone");
        const joyKnob = document.getElementById("joy-knob");
        let activeJoyId = null;
        let joyCx = 0;
        let joyCy = 0;
        const maxR = 44;

        function resetJoy() {
            activeJoyId = null;
            joyVecX = 0;
            joyVecY = 0;
            joySprint = false;
            if (joyKnob) joyKnob.style.transform = "translate(0px, 0px)";
        }

        function updateJoy(cx, cy) {
            const dx = cx - joyCx;
            const dy = cy - joyCy;
            const dist = Math.hypot(dx, dy);
            const clamped = Math.min(dist, maxR);
            const ang = Math.atan2(dy, dx);
            const kx = Math.cos(ang) * clamped;
            const ky = Math.sin(ang) * clamped;
            if (joyKnob) joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;
            const dead = 6;
            if (dist < dead) {
                joyVecX = 0;
                joyVecY = 0;
                joySprint = false;
            } else {
                const norm = Math.min(1, (dist - dead) / (maxR - dead));
                joyVecX = (dx / dist) * norm;
                joyVecY = (dy / dist) * norm;
                joySprint = norm > 0.86;
            }
        }

        if (joyZone) {
            joyZone.addEventListener("pointerdown", (e) => {
                if (!enabled || activeJoyId !== null) return;
                e.preventDefault();
                e.stopPropagation();
                DQ.SFX.unlock();
                activeJoyId = e.pointerId;
                const rect = joyZone.getBoundingClientRect();
                joyCx = rect.left + rect.width / 2;
                joyCy = rect.top + rect.height / 2;
                updateJoy(e.clientX, e.clientY);
                try { joyZone.setPointerCapture(e.pointerId); } catch (_) {}
            });
            joyZone.addEventListener("pointermove", (e) => {
                if (e.pointerId !== activeJoyId) return;
                e.preventDefault();
                updateJoy(e.clientX, e.clientY);
            });
            joyZone.addEventListener("pointerup", (e) => { if (e.pointerId === activeJoyId) resetJoy(); });
            joyZone.addEventListener("pointercancel", (e) => { if (e.pointerId === activeJoyId) resetJoy(); });
            joyZone.addEventListener("lostpointercapture", resetJoy);
        }

        // 右下觸控動作按鈕
        function bindTapBtn(id, onDown, onUp) {
            const btn = document.getElementById(id);
            if (!btn) return;
            let pid = null;
            btn.addEventListener("pointerdown", (e) => {
                if (!enabled) return;
                e.preventDefault();
                e.stopPropagation();
                DQ.SFX.unlock();
                pid = e.pointerId;
                btn.classList.add("pressed");
                if (onDown) onDown();
                try { btn.setPointerCapture(e.pointerId); } catch (_) {}
            });
            function release(e) {
                if (e.pointerId !== pid) return;
                pid = null;
                btn.classList.remove("pressed");
                if (onUp) onUp();
            }
            btn.addEventListener("pointerup", release);
            btn.addEventListener("pointercancel", release);
            btn.addEventListener("lostpointercapture", () => {
                pid = null;
                btn.classList.remove("pressed");
                if (onUp) onUp();
            });
        }

        bindTapBtn("btn-attack", () => { state.attackJustPressed = true; });
        bindTapBtn("btn-jump", () => { state.jumpJustPressed = true; });
        bindTapBtn("btn-roll", () => { state.rollJustPressed = true; });
        bindTapBtn("btn-shield", () => { btnShield = true; }, () => { btnShield = false; });
        bindTapBtn("btn-math", () => { state.mathJustPressed = true; });
        bindTapBtn("btn-lock", () => { state.lockJustPressed = true; });
        bindTapBtn("btn-potion", () => { state.potionJustPressed = true; });

        function sample() {
            let kx = 0;
            let ky = 0;
            if (keys.has("KeyW") || keys.has("ArrowUp")) ky -= 1;
            if (keys.has("KeyS") || keys.has("ArrowDown")) ky += 1;
            if (keys.has("KeyA") || keys.has("ArrowLeft")) kx -= 1;
            if (keys.has("KeyD") || keys.has("ArrowRight")) kx += 1;

            const usingJoy = Math.hypot(joyVecX, joyVecY) > 0.05;
            state.moveX = usingJoy ? joyVecX : kx;
            state.moveY = usingJoy ? joyVecY : ky;
            state.sprint = joySprint || keys.has("ShiftLeft") || keys.has("ShiftRight");
            state.shield = btnShield || rightDown || keys.has("KeyL");
            state.keyTurn = (keys.has("KeyQ") ? 1 : 0) - (keys.has("KeyC") ? 1 : 0);
            return state;
        }

        function clearEdges() {
            state.attackJustPressed = false;
            state.jumpJustPressed = false;
            state.rollJustPressed = false;
            state.mathJustPressed = false;
            state.lockJustPressed = false;
            state.potionJustPressed = false;
            state.elixirJustPressed = false;
            state.interactJustPressed = false;
            state.camResetJustPressed = false;
        }

        return {
            sample,
            clearEdges,
            setEnabled: (v) => { enabled = !!v; if (!v) { keys.clear(); resetJoy(); btnShield = false; rightDown = false; } }
        };
    }

    DQ.createInput = createInput;
})();
