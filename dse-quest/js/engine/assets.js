(function () {
    "use strict";
    const DQ = window.DSEQuest;

    const loader = new THREE.GLTFLoader();
    const cache = new Map();
    const inflight = new Map();

    // 生成輕量 3 階賽璐璐漸層貼圖（供需要 Toon 感的材質使用）
    function createToonRamp() {
        const c = document.createElement("canvas");
        c.width = 4;
        c.height = 1;
        const ctx = c.getContext("2d");
        const grad = ["#6b7280", "#b8bec8", "#e5e7eb", "#ffffff"];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = grad[i];
            ctx.fillRect(i, 0, 1, 1);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.minFilter = THREE.NearestFilter;
        tex.magFilter = THREE.NearestFilter;
        tex.generateMipmaps = false;
        return tex;
    }

    const toonRamp = createToonRamp();

    function stylizeObject(root, opts) {
        const castShadow = opts && opts.castShadow !== undefined ? opts.castShadow : true;
        const receiveShadow = opts && opts.receiveShadow !== undefined ? opts.receiveShadow : true;
        root.traverse((obj) => {
            if (!obj.isMesh) return;
            obj.castShadow = castShadow;
            obj.receiveShadow = receiveShadow;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (let i = 0; i < mats.length; i++) {
                const m = mats[i];
                if (!m) continue;
                if (m.map && THREE.sRGBEncoding) {
                    m.map.encoding = THREE.sRGBEncoding;
                }
                if (m.isMeshStandardMaterial) {
                    m.roughness = Math.max(0.58, Math.min(0.92, m.roughness !== undefined ? m.roughness : 0.78));
                    m.metalness = Math.min(0.25, m.metalness !== undefined ? m.metalness : 0.05);
                }
                m.side = m.transparent ? THREE.DoubleSide : m.side;
            }
        });
        return root;
    }

    function loadModel(url) {
        if (cache.has(url)) return Promise.resolve(cache.get(url));
        if (inflight.has(url)) return inflight.get(url);

        const p = new Promise((resolve) => {
            loader.load(
                url,
                (gltf) => {
                    cache.set(url, gltf);
                    inflight.delete(url);
                    resolve(gltf);
                },
                undefined,
                (err) => {
                    console.warn("[DSEQuest.Assets] 載入失敗:", url, err);
                    inflight.delete(url);
                    resolve(null);
                }
            );
        });
        inflight.set(url, p);
        return p;
    }

    async function preloadList(urls, onProgress) {
        let done = 0;
        const total = Math.max(1, urls.length);
        const results = await Promise.all(
            urls.map((u) =>
                loadModel(u).then((res) => {
                    done++;
                    if (onProgress) onProgress(done / total, u, done, total);
                    return res;
                })
            )
        );
        return results;
    }

    function cloneStatic(url, opts) {
        const gltf = cache.get(url);
        if (!gltf || !gltf.scene) return null;
        const cloned = gltf.scene.clone(true);
        stylizeObject(cloned, opts);
        return cloned;
    }

    function cloneSkinned(url, opts) {
        const gltf = cache.get(url);
        if (!gltf || !gltf.scene) return null;
        const scene = THREE.SkeletonUtils ? THREE.SkeletonUtils.clone(gltf.scene) : gltf.scene.clone(true);
        stylizeObject(scene, opts);
        return { scene, animations: gltf.animations || [] };
    }

    function normalizeToGround(obj, targetHeight, rotY) {
        const wrap = new THREE.Group();
        if (rotY) obj.rotation.y = rotY;
        wrap.add(obj);
        wrap.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(obj);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        if (targetHeight && size.y > 0.001) {
            const s = targetHeight / size.y;
            obj.scale.multiplyScalar(s);
            wrap.updateMatrixWorld(true);
            box.setFromObject(obj);
        }
        box.getCenter(center);
        obj.position.x -= center.x;
        obj.position.z -= center.z;
        obj.position.y -= box.min.y;
        return wrap;
    }

    // 輕量 WebAudio 合成音效（零外部音檔依賴）
    const SFX = {
        ctx: null,
        muted: false,
        unlock() {
            if (this.ctx) {
                if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
                return;
            }
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
        },
        toggleMute() {
            this.muted = !this.muted;
            return this.muted;
        },
        _tone(freqStart, freqEnd, dur, type, gainPeak) {
            if (this.muted || !this.ctx) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = type || "triangle";
            osc.frequency.setValueAtTime(freqStart, now);
            if (freqEnd !== freqStart) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + dur);
            }
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(gainPeak || 0.12, now + 0.015);
            g.gain.exponentialRampToValueAtTime(0.001, now + dur);
            osc.connect(g);
            g.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.02);
        },
        _noise(dur, filterFreq, gainPeak) {
            if (this.muted || !this.ctx) return;
            const sr = this.ctx.sampleRate;
            const len = Math.max(1, Math.floor(sr * dur));
            const buf = this.ctx.createBuffer(1, len, sr);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = "bandpass";
            flt.frequency.value = filterFreq || 900;
            const g = this.ctx.createGain();
            const now = this.ctx.currentTime;
            g.gain.setValueAtTime(gainPeak || 0.08, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + dur);
            src.connect(flt);
            flt.connect(g);
            g.connect(this.ctx.destination);
            src.start(now);
        },
        swing(step) {
            const p = step === 3 ? 280 : step === 2 ? 360 : 410;
            this._noise(step === 3 ? 0.22 : 0.13, step === 3 ? 1100 : 1450, 0.09);
            this._tone(p, p * 0.42, step === 3 ? 0.2 : 0.11, "sawtooth", 0.04);
        },
        hit(heavy) {
            this._tone(heavy ? 185 : 230, 58, heavy ? 0.18 : 0.11, "square", heavy ? 0.11 : 0.08);
            this._noise(0.09, heavy ? 700 : 1200, 0.09);
        },
        slimePop() {
            this._tone(260, 620, 0.16, "sine", 0.12);
            this._tone(520, 880, 0.18, "triangle", 0.08);
        },
        jump() {
            this._tone(220, 440, 0.14, "sine", 0.07);
        },
        roll() {
            this._noise(0.22, 520, 0.07);
            this._tone(160, 95, 0.18, "triangle", 0.04);
        },
        shieldUp() {
            this._tone(420, 560, 0.09, "triangle", 0.06);
        },
        equip() {
            this._tone(520, 780, 0.08, "triangle", 0.08);
            setTimeout(() => this._tone(780, 1040, 0.11, "sine", 0.07), 55);
        },
        chime() {
            const notes = [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((f, idx) => {
                setTimeout(() => this._tone(f, f, 0.28, "sine", 0.065), idx * 70);
            });
        }
    };

    DQ.Assets = {
        loadModel,
        preloadList,
        cloneStatic,
        cloneSkinned,
        stylizeObject,
        normalizeToGround,
        toonRamp,
        has: (url) => cache.has(url)
    };
    DQ.SFX = SFX;
})();
