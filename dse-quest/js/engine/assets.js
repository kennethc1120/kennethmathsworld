(function () {
    "use strict";
    const DQ = window.DSEQuest;

    const loader = new THREE.GLTFLoader();
    const texLoader = new THREE.TextureLoader();
    const cache = new Map();
    const inflight = new Map();
    const sharedTexCache = new Map();
    let procTexCache = null;
    let bgPreloadCtrl = null;

    function cancelPreload() {
        if (bgPreloadCtrl) {
            try { bgPreloadCtrl.abort(); } catch (_) {}
            bgPreloadCtrl = null;
        }
    }

    const TEX_SLOTS = ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"];
    let maxAniso = 8;
    function setMaxAnisotropy(n) { maxAniso = Math.max(1, Math.min(16, Number(n) || 1)); }
    function applyTexQuality(t) {
        if (t && typeof t === "object") {
            t.anisotropy = maxAniso;
        }
        return t;
    }

    // 貼圖去重：多個 GLTF 參照同一張 PNG 時共用單一 GPU Texture，大幅減低 iPhone VRAM
    function deduplicateTextures(root) {
        if (!root) return;
        root.traverse((obj) => {
            if (!obj.isMesh) return;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (let i = 0; i < mats.length; i++) {
                const m = mats[i];
                if (!m) continue;
                for (let s = 0; s < TEX_SLOTS.length; s++) {
                    const slot = TEX_SLOTS[s];
                    const t = m[slot];
                    if (!t || !t.image) continue;
                    applyTexQuality(t);
                    const src = t.image.src || t.image.currentSrc || t.name || "";
                    if (!src || src.startsWith("data:")) continue;
                    const key = src + "|" + (t.flipY ? 1 : 0) + "|" + (t.encoding || 0);
                    if (sharedTexCache.has(key)) {
                        const existing = sharedTexCache.get(key);
                        if (existing !== t) {
                            m[slot] = existing;
                            m.needsUpdate = true;
                            try { t.dispose(); } catch (_) {}
                        }
                    } else {
                        sharedTexCache.set(key, t);
                    }
                }
            }
        });
    }

    // 偵測透空植物材質並自動套用 alphaTest，徹底解決樹葉／花草／藤蔓變黑框或排序破圖
    const FOLIAGE_NAME_RE = /leaf|leaves|vine|fern|flower|clover|petal/i;

    function isFoliageMaterial(mat) {
        if (!mat) return false;
        const n = mat.name || "";
        const mapName = (mat.map && mat.map.name) || "";
        const imgSrc = (mat.map && mat.map.image && mat.map.image.src) || "";
        return (
            !!mat.alphaMap ||
            mat.alphaTest > 0 ||
            FOLIAGE_NAME_RE.test(n) ||
            FOLIAGE_NAME_RE.test(mapName) ||
            FOLIAGE_NAME_RE.test(imgSrc)
        );
    }

    function stylizeObject(root, opts) {
        const castShadow = opts && opts.castShadow !== undefined ? opts.castShadow : true;
        const receiveShadow = opts && opts.receiveShadow !== undefined ? opts.receiveShadow : true;
        const keepTransparent = !!(opts && opts.keepTransparent);
        const wantRim = !!(opts && opts.rimLight);
        const wantHeroOutline = !!(opts && opts.heroOutline);

        root.traverse((obj) => {
            if (!obj.isMesh) return;
            obj.castShadow = castShadow;
            obj.receiveShadow = receiveShadow;
            const isArr = Array.isArray(obj.material);
            const mats = isArr ? obj.material : [obj.material];
            for (let i = 0; i < mats.length; i++) {
                let m = mats[i];
                if (!m) continue;
                if (m.map) {
                    if (THREE.sRGBEncoding) m.map.encoding = THREE.sRGBEncoding;
                    applyTexQuality(m.map);
                }
                if (m.normalMap) applyTexQuality(m.normalMap);
                if (m.roughnessMap) applyTexQuality(m.roughnessMap);
                if (m.emissiveMap && THREE.sRGBEncoding) {
                    m.emissiveMap.encoding = THREE.sRGBEncoding;
                }
                if (m.isMeshStandardMaterial) {
                    // 保留 Quaternius/KayKit 原裝 PBR 法線與粗糙度貼圖質感，不再硬拉高 roughness
                    m.envMapIntensity = 0.92;
                    if (!m.roughnessMap) {
                        m.roughness = Math.max(0.42, Math.min(0.90, m.roughness !== undefined ? m.roughness : 0.72));
                    }
                    if (!m.metalnessMap && m.metalness !== undefined) {
                        m.metalness = Math.min(0.62, m.metalness);
                    }
                    if ((!m.userData || !m.userData._dqCel) && typeof m.onBeforeCompile === "function" && typeof m.clone === "function") {
                        m = m.clone();
                        const mode = wantHeroOutline ? "hero" : wantRim ? "char" : "env";
                        m.userData = Object.assign({}, m.userData, { _dqRim: wantRim, _dqHeroOutline: wantHeroOutline, _dqCel: mode });
                        m.onBeforeCompile = (shader) => {
                            if (!shader || !shader.fragmentShader) return;
                            // 烘焙式縫隙＋接地 AO（無即時陰影嘅低畫質檔位仍保有立體體積感，零額外下載容量）
                            if (shader.vertexShader && shader.vertexShader.includes("#include <common>") && shader.vertexShader.includes("#include <beginnormal_vertex>")) {
                                shader.vertexShader = shader.vertexShader
                                    .replace("#include <common>", "#include <common>\nvarying float vDqAoFactor;")
                                    .replace(
                                        "#include <beginnormal_vertex>",
                                        `#include <beginnormal_vertex>
                                        {
                                            float _dqNormAo = mix(0.68, 1.04, smoothstep(-0.85, 0.55, objectNormal.y));
                                            float _dqBaseAo = ${wantRim ? "1.0" : "mix(0.84, 1.0, smoothstep(-0.05, 0.65, position.y))"};
                                            vDqAoFactor = _dqNormAo * _dqBaseAo;
                                        }`
                                    );
                            }
                            if (shader.fragmentShader.includes("#include <common>")) {
                                shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vDqAoFactor;");
                            }
                            // 暖陽冷影 + 柔邊賽璐璐分層光影（保留 PBR 法線細節、消除低模灰暗泥膠感）
                            if (shader.fragmentShader.includes("#include <lights_fragment_end>")) {
                                shader.fragmentShader = shader.fragmentShader.replace(
                                    "#include <lights_fragment_end>",
                                    `#include <lights_fragment_end>
                                    {
                                        float _dqAo = clamp(vDqAoFactor, 0.62, 1.05);
                                        float _dqDirLum = dot(reflectedLight.directDiffuse, vec3(0.299, 0.587, 0.114));
                                        float _dqBand = mix(0.72, 1.12, smoothstep(0.06, 0.30, _dqDirLum)) * mix(1.0, 1.07, smoothstep(0.42, 0.72, _dqDirLum));
                                        reflectedLight.directDiffuse = reflectedLight.directDiffuse * mix(1.0, _dqBand, 0.44) * mix(0.84, 1.0, _dqAo) * vec3(1.03, 1.01, 0.96);
                                        float _dqShad = 1.0 - smoothstep(0.04, 0.30, _dqDirLum);
                                        reflectedLight.indirectDiffuse = reflectedLight.indirectDiffuse * _dqAo + diffuseColor.rgb * vec3(${wantRim && !wantHeroOutline ? "0.24, 0.28, 0.36" : "0.065, 0.088, 0.155"}) * _dqShad * _dqAo;
                                        float _dqSatLum = dot(reflectedLight.directDiffuse, vec3(0.299, 0.587, 0.114));
                                        float _dqChroma = length(reflectedLight.directDiffuse - vec3(_dqSatLum));
                                        float _dqHarm = mix(1.06, 0.90, smoothstep(0.22, 0.72, _dqChroma));
                                        reflectedLight.directDiffuse = mix(vec3(_dqSatLum), reflectedLight.directDiffuse, _dqHarm);
                                    }`
                                );
                            }
                            if (wantRim && shader.fragmentShader.includes("#include <dithering_fragment>")) {
                                const inkBlock = wantHeroOutline
                                    ? `float _dqInk = smoothstep(0.60, 0.84, _dqFres);
                                       gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.028, 0.04, 0.08), _dqInk * 0.90);`
                                    : `float _dqInk = smoothstep(0.84, 0.97, _dqFres) * (1.0 - _dqTopMask * 0.45);
                                       gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.45 + vec3(0.06, 0.08, 0.14), _dqInk * 0.38);`;
                                shader.fragmentShader = shader.fragmentShader.replace(
                                    "#include <dithering_fragment>",
                                    `{
                                        vec3 _dqN = normalize(vNormal);
                                        vec3 _dqV = normalize(vViewPosition);
                                        float _dqNdotV = clamp(abs(dot(_dqN, _dqV)), 0.0, 1.0);
                                        float _dqFres = 1.0 - _dqNdotV;
                                        float _dqTopMask = smoothstep(${wantHeroOutline ? "-0.25" : "-0.75"}, 0.45, _dqN.y);
                                        float _dqRimBand = smoothstep(${wantHeroOutline ? "0.50, 0.84" : "0.42, 0.82"}, _dqFres) * _dqTopMask;
                                        gl_FragColor.rgb += vec3(${wantHeroOutline ? "1.0, 0.93, 0.76" : "0.88, 0.96, 1.0"}) * _dqRimBand * ${wantHeroOutline ? "0.28" : "0.52"};
                                        ${inkBlock}
                                    }
                                    #include <dithering_fragment>`
                                );
                            }
                        };
                        m.customProgramCacheKey = () => (wantHeroOutline ? "dq_cel_hero_v5" : wantRim ? "dq_cel_char_v5" : "dq_cel_env_v4");
                        if (isArr) mats[i] = m;
                        else obj.material = m;
                    }
                }
                const foliage = !keepTransparent && (isFoliageMaterial(m) || FOLIAGE_NAME_RE.test(obj.name || ""));
                if (foliage && m.map) {
                    m.alphaTest = 0.42;
                    m.transparent = false;
                    m.depthWrite = true;
                    m.side = THREE.DoubleSide;
                    m.needsUpdate = true;
                } else if (m.transparent) {
                    m.side = THREE.DoubleSide;
                }
            }
        });
        return root;
    }

    function loadModel(url) {
        if (cache.has(url)) return Promise.resolve(cache.get(url));
        if (inflight.has(url)) return inflight.get(url);

        const p = new Promise((resolve) => {
            let settled = false;
            let timer = null;
            const finish = (val) => {
                if (settled) return;
                settled = true;
                if (timer !== null) clearTimeout(timer);
                inflight.delete(url);
                resolve(val);
            };
            timer = setTimeout(() => {
                console.warn("[DSEQuest.Assets] 載入逾時 (12s):", url);
                finish(null);
            }, 12000);
            loader.load(
                url,
                (gltf) => {
                    if (gltf && gltf.scene) deduplicateTextures(gltf.scene);
                    cache.set(url, gltf);
                    finish(gltf);
                },
                undefined,
                (err) => {
                    console.warn("[DSEQuest.Assets] 載入失敗:", url, err);
                    finish(null);
                }
            );
        });
        inflight.set(url, p);
        return p;
    }

    function loadTexture(url, srgb) {
        return new Promise((resolve) => {
            texLoader.load(
                url,
                (tex) => {
                    if (srgb && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
                    applyTexQuality(tex);
                    resolve(tex);
                },
                undefined,
                () => resolve(null)
            );
        });
    }

    function loadModelAbortable(url, signal) {
        if (cache.has(url)) return Promise.resolve(cache.get(url));
        if (signal && signal.aborted) return Promise.resolve(null);
        // 僅對自足二進位 .glb 使用 fetch + parse 以支援無警告 AbortController 取消
        if (!/\.glb(\?|$)/i.test(url) || typeof fetch !== "function" || typeof loader.parse !== "function") {
            return loadModel(url);
        }
        if (inflight.has(url)) return inflight.get(url);
        const p = new Promise((resolve) => {
            let settled = false;
            const finish = (val) => {
                if (settled) return;
                settled = true;
                inflight.delete(url);
                resolve(val);
            };
            const basePath = url.slice(0, url.lastIndexOf("/") + 1);
            fetch(url, { signal })
                .then((res) => {
                    if (!res || !res.ok) return null;
                    return res.arrayBuffer();
                })
                .then((buf) => {
                    if (!buf || (signal && signal.aborted)) { finish(null); return; }
                    loader.parse(
                        buf,
                        basePath,
                        (gltf) => {
                            if (gltf && gltf.scene) deduplicateTextures(gltf.scene);
                            cache.set(url, gltf);
                            finish(gltf);
                        },
                        () => finish(null)
                    );
                })
                .catch((err) => {
                    if (err && err.name === "AbortError") { finish(null); return; }
                    finish(null);
                });
        });
        inflight.set(url, p);
        return p;
    }

    async function preloadList(urls, onProgress, concurrencyOverride, opts) {
        let done = 0;
        const total = Math.max(1, urls.length);
        const isMob = Boolean(DQ.CONFIG && DQ.CONFIG.IS_MOBILE);
        const isBg = !!(opts && opts.background);
        let signal = null;
        if (isBg && typeof AbortController !== "undefined") {
            cancelPreload();
            bgPreloadCtrl = new AbortController();
            signal = bgPreloadCtrl.signal;
        }
        const concurrency = concurrencyOverride || (isMob ? 2 : 8);
        const results = new Array(urls.length);
        let cursor = 0;

        async function worker() {
            while (cursor < urls.length) {
                if (signal && signal.aborted) return;
                const idx = cursor++;
                const u = urls[idx];
                results[idx] = isBg ? await loadModelAbortable(u, signal) : await loadModel(u);
                if (signal && signal.aborted) return;
                done++;
                if (onProgress) onProgress(done / total, u, done, total);
                // iOS Safari 喘氣機制：每解析完一個模型讓出主執行緒繪製進度條，防止 Hang 機
                if (isMob) await new Promise((r) => setTimeout(r, 0));
            }
        }
        const workers = [];
        for (let i = 0; i < Math.min(concurrency, urls.length); i++) workers.push(worker());
        await Promise.all(workers);
        if (isBg && bgPreloadCtrl && bgPreloadCtrl.signal === signal) {
            bgPreloadCtrl = null;
        }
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
        scene.traverse((o) => {
            if (o.isSkinnedMesh) o.frustumCulled = false;
        });
        stylizeObject(scene, opts);
        return { scene, animations: gltf.animations || [] };
    }

    function normalizeToGround(obj, targetHeight, rotY) {
        const wrap = new THREE.Group();
        if (rotY) obj.rotation.y = rotY;
        wrap.add(obj);
        wrap.updateMatrixWorld(true);
        const skinned = [];
        obj.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
        function computeBox() {
            wrap.updateMatrixWorld(true);
            if (skinned.length > 0) {
                const b = new THREE.Box3();
                const v = new THREE.Vector3();
                for (let s = 0; s < skinned.length; s++) {
                    const sm = skinned[s];
                    if (sm.skeleton && sm.skeleton.update) sm.skeleton.update();
                    const pos = sm.geometry && sm.geometry.attributes && sm.geometry.attributes.position;
                    if (!pos) continue;
                    const step = Math.max(1, Math.floor(pos.count / 900));
                    const useBone = typeof sm.boneTransform === "function" && sm.skeleton;
                    for (let i = 0; i < pos.count; i += step) {
                        v.fromBufferAttribute(pos, i);
                        if (useBone) sm.boneTransform(i, v);
                        v.applyMatrix4(sm.matrixWorld);
                        b.expandByPoint(v);
                    }
                }
                if (!b.isEmpty()) return b;
            }
            return new THREE.Box3().setFromObject(obj);
        }
        let box = computeBox();
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        if (targetHeight && size.y > 0.001) {
            const s = targetHeight / size.y;
            obj.scale.multiplyScalar(s);
            wrap.updateMatrixWorld(true);
            box = computeBox();
        }
        box.getCenter(center);
        obj.position.x -= center.x;
        obj.position.z -= center.z;
        obj.position.y -= box.min.y;
        return wrap;
    }

    // ===== 高解析程式化 PBR 貼圖（無縫草地 / Sobel 法線 / 流動水面法線 / 柔雲 / 柔光火燄） =====
    function heightCanvasToNormalTexture(srcCanvas, strength) {
        const w = srcCanvas.width;
        const h = srcCanvas.height;
        const sCtx = srcCanvas.getContext("2d");
        const src = sCtx.getImageData(0, 0, w, h).data;

        const outC = document.createElement("canvas");
        outC.width = w;
        outC.height = h;
        const oCtx = outC.getContext("2d");
        const out = oCtx.createImageData(w, h);
        const dst = out.data;

        const lum = (x, y) => {
            const wx = (x + w) % w;
            const wy = (y + h) % h;
            const i = (wy * w + wx) * 4;
            return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
        };

        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const tl = lum(x - 1, y - 1);
                const t  = lum(x,     y - 1);
                const tr = lum(x + 1, y - 1);
                const l  = lum(x - 1, y);
                const r  = lum(x + 1, y);
                const bl = lum(x - 1, y + 1);
                const b  = lum(x,     y + 1);
                const br = lum(x + 1, y + 1);

                const dX = (tr + 2 * r + br) - (tl + 2 * l + bl);
                const dY = (bl + 2 * b + br) - (tl + 2 * t + tr);
                let nx = -dX * strength;
                let ny = -dY * strength;
                let nz = 1.0;
                const inv = 1.0 / Math.hypot(nx, ny, nz);
                nx *= inv; ny *= inv; nz *= inv;

                const idx = (y * w + x) * 4;
                dst[idx]     = Math.round((nx * 0.5 + 0.5) * 255);
                dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
                dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
                dst[idx + 3] = 255;
            }
        }
        oCtx.putImageData(out, 0, 0);
        const tex = new THREE.CanvasTexture(outC);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    function createProceduralTextures() {
        if (procTexCache) return procTexCache;

        // 1. 512x512 無縫手繪吉卜力草原貼圖 + 法線凹凸圖
        const gw = 512;
        const gCanvas = document.createElement("canvas");
        gCanvas.width = gw;
        gCanvas.height = gw;
        const gCtx = gCanvas.getContext("2d");

        // 溫潤暖翠底色（避免偏灰白）
        gCtx.fillStyle = "#b5cf9f";
        gCtx.fillRect(0, 0, gw, gw);

        // 決定性隨機，保證無縫邊界平鋪 (wrap-around draw)
        let seed = 4201;
        const rnd = () => {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            return seed / 4294967296;
        };

        // 柔和苔蘚／土壤斑塊
        for (let i = 0; i < 160; i++) {
            const x = rnd() * gw;
            const y = rnd() * gw;
            const r = 18 + rnd() * 44;
            const bright = rnd() > 0.48;
            const col = bright ? "rgba(218, 236, 198, 0.14)" : "rgba(116, 146, 108, 0.16)";
            for (const ox of [-gw, 0, gw]) {
                for (const oy of [-gw, 0, gw]) {
                    if (x + ox < -r || x + ox > gw + r || y + oy < -r || y + oy > gw + r) continue;
                    const grad = gCtx.createRadialGradient(x + ox, y + oy, 2, x + ox, y + oy, r);
                    grad.addColorStop(0, col);
                    grad.addColorStop(1, "rgba(0,0,0,0)");
                    gCtx.fillStyle = grad;
                    gCtx.beginPath();
                    gCtx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
                    gCtx.fill();
                }
            }
        }

        // 數千筆分層草葉細節
        for (let i = 0; i < 3400; i++) {
            const x = rnd() * gw;
            const y = rnd() * gw;
            const len = 6 + rnd() * 14;
            const ang = -Math.PI / 2 + (rnd() - 0.5) * 0.9;
            const shade = Math.floor(150 + rnd() * 90);
            const green = Math.min(255, shade + 14);
            const blue = Math.max(90, shade - 22);
            gCtx.strokeStyle = `rgba(${shade - 8}, ${green}, ${blue}, ${0.32 + rnd() * 0.34})`;
            gCtx.lineWidth = 1.2 + rnd() * 1.4;
            gCtx.lineCap = "round";
            const dx = Math.cos(ang) * len;
            const dy = Math.sin(ang) * len;
            for (const ox of [-gw, 0, gw]) {
                for (const oy of [-gw, 0, gw]) {
                    if (x + ox < -20 || x + ox > gw + 20 || y + oy < -20 || y + oy > gw + 20) continue;
                    gCtx.beginPath();
                    gCtx.moveTo(x + ox, y + oy);
                    gCtx.lineTo(x + ox + dx, y + oy + dy);
                    gCtx.stroke();
                }
            }
        }

        // 少量小碎石點綴增加真實感
        for (let i = 0; i < 110; i++) {
            const x = rnd() * gw;
            const y = rnd() * gw;
            const r = 1.3 + rnd() * 2.4;
            gCtx.fillStyle = rnd() > 0.5 ? "rgba(182, 174, 152, 0.36)" : "rgba(130, 128, 114, 0.32)";
            gCtx.beginPath();
            gCtx.arc(x, y, r, 0, Math.PI * 2);
            gCtx.fill();
        }

        const grassMap = new THREE.CanvasTexture(gCanvas);
        grassMap.wrapS = grassMap.wrapT = THREE.RepeatWrapping;
        grassMap.repeat.set(22, 22);
        applyTexQuality(grassMap);
        if (THREE.sRGBEncoding) grassMap.encoding = THREE.sRGBEncoding;

        const grassNormal = heightCanvasToNormalTexture(gCanvas, 1.8);
        grassNormal.repeat.set(22, 22);
        applyTexQuality(grassNormal);

        // 2. 256x256 水面波紋高度圖 → 法線貼圖（無縫週期三角函數疊加）
        const ww = 256;
        const wCanvas = document.createElement("canvas");
        wCanvas.width = ww;
        wCanvas.height = ww;
        const wCtx = wCanvas.getContext("2d");
        const wImg = wCtx.createImageData(ww, ww);
        for (let y = 0; y < ww; y++) {
            for (let x = 0; x < ww; x++) {
                const u = (x / ww) * Math.PI * 2;
                const v = (y / ww) * Math.PI * 2;
                const hVal =
                    Math.sin(u * 2 + v * 1) * 0.28 +
                    Math.cos(u * 3 - v * 2) * 0.22 +
                    Math.sin(u * 5 + v * 4) * 0.14 +
                    Math.cos(u * 7 - v * 6) * 0.08;
                const lum = Math.round((hVal * 0.55 + 0.5) * 255);
                const idx = (y * ww + x) * 4;
                wImg.data[idx] = lum;
                wImg.data[idx + 1] = lum;
                wImg.data[idx + 2] = lum;
                wImg.data[idx + 3] = 255;
            }
        }
        wCtx.putImageData(wImg, 0, 0);
        const waterNormal = heightCanvasToNormalTexture(wCanvas, 2.4);
        waterNormal.repeat.set(14, 3);
        applyTexQuality(waterNormal);

        // 3. 256x128 柔邊手繪雲彩精靈
        const cCanvas = document.createElement("canvas");
        cCanvas.width = 256;
        cCanvas.height = 128;
        const cCtx = cCanvas.getContext("2d");
        const puffs = [
            [72, 76, 42], [116, 58, 52], [158, 66, 46], [190, 80, 34], [104, 84, 36]
        ];
        puffs.forEach(([px, py, pr]) => {
            const grad = cCtx.createRadialGradient(px, py - 6, pr * 0.12, px, py, pr);
            grad.addColorStop(0, "rgba(255, 252, 244, 0.92)");
            grad.addColorStop(0.55, "rgba(244, 248, 255, 0.58)");
            grad.addColorStop(1, "rgba(220, 236, 255, 0)");
            cCtx.fillStyle = grad;
            cCtx.beginPath();
            cCtx.arc(px, py, pr, 0, Math.PI * 2);
            cCtx.fill();
        });
        const cloudMap = new THREE.CanvasTexture(cCanvas);
        if (THREE.sRGBEncoding) cloudMap.encoding = THREE.sRGBEncoding;

        // 4. 128x128 柔和發光火燄精靈（取代幾何圓錐火燄）
        const fCanvas = document.createElement("canvas");
        fCanvas.width = 128;
        fCanvas.height = 128;
        const fCtx = fCanvas.getContext("2d");
        const fg = fCtx.createRadialGradient(64, 78, 4, 64, 68, 54);
        fg.addColorStop(0, "rgba(255, 252, 200, 1)");
        fg.addColorStop(0.32, "rgba(255, 190, 70, 0.92)");
        fg.addColorStop(0.68, "rgba(255, 92, 24, 0.42)");
        fg.addColorStop(1, "rgba(255, 60, 0, 0)");
        fCtx.fillStyle = fg;
        fCtx.beginPath();
        fCtx.arc(64, 70, 56, 0, Math.PI * 2);
        fCtx.fill();
        const glowSprite = new THREE.CanvasTexture(fCanvas);
        if (THREE.sRGBEncoding) glowSprite.encoding = THREE.sRGBEncoding;

        // 5. 128x128 透空吉卜力手繪草叢簇貼圖（供風吹草海 InstancedMesh 使用）
        const tCanvas = document.createElement("canvas");
        tCanvas.width = 128;
        tCanvas.height = 128;
        const tCtx = tCanvas.getContext("2d");
        const blades = [
            { x: 22, h: 78, lean: -18, w: 12 },
            { x: 38, h: 102, lean: -11, w: 13 },
            { x: 54, h: 118, lean: -3, w: 14 },
            { x: 68, h: 112, lean: 6, w: 13 },
            { x: 84, h: 98, lean: 14, w: 13 },
            { x: 102, h: 74, lean: 20, w: 11 }
        ];
        blades.forEach((b) => {
            const bg = tCtx.createLinearGradient(b.x, 128, b.x + b.lean, 128 - b.h);
            bg.addColorStop(0, "#1f5425");
            bg.addColorStop(0.45, "#3f8d35");
            bg.addColorStop(1, "#90cf4c");
            tCtx.fillStyle = bg;
            tCtx.beginPath();
            tCtx.moveTo(b.x - b.w * 0.5, 128);
            tCtx.quadraticCurveTo(b.x + b.lean * 0.35 - b.w * 0.3, 128 - b.h * 0.55, b.x + b.lean, 128 - b.h);
            tCtx.quadraticCurveTo(b.x + b.lean * 0.35 + b.w * 0.3, 128 - b.h * 0.55, b.x + b.w * 0.5, 128);
            tCtx.closePath();
            tCtx.fill();
        });
        const grassTuftMap = new THREE.CanvasTexture(tCanvas);
        if (THREE.sRGBEncoding) grassTuftMap.encoding = THREE.sRGBEncoding;

        // 6. 128x128 柔和貼地接觸暗影（Contact AO）貼圖
        const aoCanvas = document.createElement("canvas");
        aoCanvas.width = 128;
        aoCanvas.height = 128;
        const aoCtx = aoCanvas.getContext("2d");
        const aoGrad = aoCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
        aoGrad.addColorStop(0, "rgba(14, 22, 42, 0.48)");
        aoGrad.addColorStop(0.58, "rgba(18, 28, 52, 0.22)");
        aoGrad.addColorStop(1, "rgba(18, 28, 52, 0)");
        aoCtx.fillStyle = aoGrad;
        aoCtx.fillRect(0, 0, 128, 128);
        const aoMap = new THREE.CanvasTexture(aoCanvas);

        // 6b. 128x128 角色／怪物專用高對比柔和接觸陰影貼圖（草地／沙地／雪地／石板皆清晰）
        const csCanvas = document.createElement("canvas");
        csCanvas.width = 128;
        csCanvas.height = 128;
        const csCtx = csCanvas.getContext("2d");
        const csGrad = csCtx.createRadialGradient(64, 64, 6, 64, 64, 58);
        csGrad.addColorStop(0.0, "rgba(8, 12, 24, 0.86)");
        csGrad.addColorStop(0.42, "rgba(10, 16, 32, 0.56)");
        csGrad.addColorStop(0.74, "rgba(12, 18, 36, 0.22)");
        csGrad.addColorStop(1.0, "rgba(12, 18, 36, 0)");
        csCtx.fillStyle = csGrad;
        csCtx.fillRect(0, 0, 128, 128);
        const contactShadowMap = new THREE.CanvasTexture(csCanvas);

        // 7. 256x256 無縫砂岩／火山灰顆粒貼圖與岩石法線（取代非草地王國誤用的草葉紋理）
        const rCanvas = document.createElement("canvas");
        rCanvas.width = 256;
        rCanvas.height = 256;
        const rCtx = rCanvas.getContext("2d");
        const rImg = rCtx.createImageData(256, 256);
        for (let ry = 0; ry < 256; ry++) {
            for (let rx = 0; rx < 256; rx++) {
                const a = (rx / 256) * Math.PI * 2;
                const b = (ry / 256) * Math.PI * 2;
                const strata = Math.sin(b * 3 + Math.sin(a * 2) * 0.65) * 0.28 + Math.cos(a * 5 - b * 4) * 0.16;
                const grit = (((Math.sin(rx * 12.9898 + ry * 78.233) * 43758.5453) % 1) + 1) % 1;
                const v = Math.max(150, Math.min(248, Math.round(206 + strata * 26 + (grit - 0.5) * 34)));
                const idx = (ry * 256 + rx) * 4;
                rImg.data[idx] = v;
                rImg.data[idx + 1] = Math.max(0, v - 2);
                rImg.data[idx + 2] = Math.max(0, v - 4);
                rImg.data[idx + 3] = 255;
            }
        }
        rCtx.putImageData(rImg, 0, 0);
        const rockMap = new THREE.CanvasTexture(rCanvas);
        rockMap.wrapS = rockMap.wrapT = THREE.RepeatWrapping;
        rockMap.repeat.set(22, 22);
        if (THREE.sRGBEncoding) rockMap.encoding = THREE.sRGBEncoding;
        applyTexQuality(rockMap);
        const rockNormal = heightCanvasToNormalTexture(rCanvas, 1.9);
        rockNormal.repeat.set(22, 22);
        applyTexQuality(rockNormal);

        // 風吹波紋沙漠貼圖＋法線（eliminating flat sand planes in Zone 2）
        const sCanvas = document.createElement("canvas");
        sCanvas.width = 256; sCanvas.height = 256;
        const sCtx = sCanvas.getContext("2d");
        const sImg = sCtx.createImageData(256, 256);
        for (let y = 0; y < 256; y++) {
            for (let x = 0; x < 256; x++) {
                const u = (x / 256) * Math.PI * 2;
                const v = (y / 256) * Math.PI * 2;
                const ripple = Math.sin(v * 12 + Math.sin(u * 2) * 1.15) * 0.48
                    + Math.sin(v * 24 + u * 3) * 0.22
                    + Math.cos(u * 6 - v * 4) * 0.12;
                const grain = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
                const n = (grain - Math.floor(grain) - 0.5) * 0.18;
                const t = Math.max(0, Math.min(1, 0.52 + ripple * 0.36 + n));
                const idx = (y * 256 + x) * 4;
                sImg.data[idx] = Math.round(184 + t * 64);
                sImg.data[idx + 1] = Math.round(140 + t * 72);
                sImg.data[idx + 2] = Math.round(84 + t * 68);
                sImg.data[idx + 3] = 255;
            }
        }
        sCtx.putImageData(sImg, 0, 0);
        const sandMap = new THREE.CanvasTexture(sCanvas);
        sandMap.wrapS = THREE.RepeatWrapping; sandMap.wrapT = THREE.RepeatWrapping;
        sandMap.repeat.set(34, 34);
        if (THREE.sRGBEncoding) sandMap.encoding = THREE.sRGBEncoding;
        applyTexQuality(sandMap);
        const sandNormal = heightCanvasToNormalTexture(sCanvas, 2.25);
        sandNormal.repeat.set(34, 34);
        applyTexQuality(sandNormal);

        // 冰原雪紋＋岩石肌理貼圖＋法線（eliminating flat white planes in Zone 3）
        const snCanvas = document.createElement("canvas");
        snCanvas.width = 256; snCanvas.height = 256;
        const snCtx = snCanvas.getContext("2d");
        const snImg = snCtx.createImageData(256, 256);
        for (let y = 0; y < 256; y++) {
            for (let x = 0; x < 256; x++) {
                const u = (x / 256) * Math.PI * 2;
                const v = (y / 256) * Math.PI * 2;
                const drift = Math.sin(u * 5 + Math.cos(v * 3) * 1.1) * 0.42 + Math.cos(v * 9 + u * 2) * 0.24;
                const grain = Math.sin(x * 19.31 + y * 57.17) * 23456.789;
                const n = (grain - Math.floor(grain) - 0.5) * 0.16;
                const t = Math.max(0, Math.min(1, 0.54 + drift * 0.36 + n));
                const idx = (y * 256 + x) * 4;
                snImg.data[idx] = Math.round(138 + t * 106);
                snImg.data[idx + 1] = Math.round(174 + t * 76);
                snImg.data[idx + 2] = Math.round(214 + t * 41);
                snImg.data[idx + 3] = 255;
            }
        }
        snCtx.putImageData(snImg, 0, 0);
        const snowMap = new THREE.CanvasTexture(snCanvas);
        snowMap.wrapS = THREE.RepeatWrapping; snowMap.wrapT = THREE.RepeatWrapping;
        snowMap.repeat.set(26, 26);
        if (THREE.sRGBEncoding) snowMap.encoding = THREE.sRGBEncoding;
        applyTexQuality(snowMap);
        const snowNormal = heightCanvasToNormalTexture(snCanvas, 2.1);
        snowNormal.repeat.set(26, 26);
        applyTexQuality(snowNormal);

        procTexCache = { grassMap, grassNormal, sandMap, sandNormal, snowMap, snowNormal, waterNormal, cloudMap, glowSprite, grassTuftMap, aoMap, contactShadowMap, rockMap, rockNormal };
        return procTexCache;
    }

    function createContactShadow(radius, opacity) {
        const pt = createProceduralTextures();
        const mat = new THREE.MeshBasicMaterial({
            map: pt.contactShadowMap || pt.aoMap,
            transparent: true,
            opacity: opacity !== undefined ? opacity : 0.72,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4
        });
        const r = radius || 1.4;
        const disc = new THREE.Mesh(new THREE.PlaneGeometry(r, r).rotateX(-Math.PI / 2), mat);
        disc.renderOrder = 2;
        disc.userData._dqNoOccFade = true;
        return disc;
    }

    // 混合音效與 BGM 引擎：WebAudio 零延遲 SFX + MP3 背景音樂（3態 explore/combat/boss 平滑過渡／5王國分層環境音／音樂音效獨立音量／preload=none 延遲串流／合成音樂備援）
    const BGM_TRACKS = {
        zone1: "./audio/zone1.mp3",
        zone2: "./audio/zone2.mp3",
        zone3: "./audio/zone3.mp3",
        zone4: "./audio/zone4.mp3",
        zone5: "./audio/zone5.mp3",
        boss:  "./audio/boss.mp3"
    };
    const BGM_BASE_VOL = 0.33;
    const BGM_COMBAT_VOL = 0.39;
    const BGM_DUCK_VOL = 0.11;
    const AMBIENT_PROFILES = {
        zone1: { name: "emerald_meadow",   type: "bandpass", freq: 520, q: 0.7, vol: 0.068, streamFreq: 1650, streamVol: 0.024, lfoFreq: 0.35, accentMs: 3600 },
        zone2: { name: "desert_ruins",     type: "bandpass", freq: 340, q: 1.2, vol: 0.082, lfoFreq: 0.18, accentMs: 5200 },
        zone3: { name: "alpine_blizzard",  type: "highpass", freq: 920, q: 0.8, vol: 0.055, lfoFreq: 0.25, whistleFreq: 640, whistleVol: 0.008, accentMs: 3900 },
        zone4: { name: "volcanic_caldera", type: "lowpass",  freq: 140, q: 1.5, vol: 0.115, droneFreq: 42, droneType: "sawtooth", droneVol: 0.018, accentMs: 1450 },
        zone5: { name: "demon_citadel",    type: "lowpass",  freq: 200, q: 2.0, vol: 0.092, droneFreq: 65, droneFifth: 97.5, droneType: "sine", droneVol: 0.020, accentMs: 4600 }
    };
    const clampVol = (v) => Math.max(0, Math.min(1, Number(v) || 0));

    let initSfxMute = false;
    let initBgmMute = false;
    let initMasterVol = 0.85;
    let initBgmVol = 0.80;
    let initSfxVol = 0.85;
    try {
        initSfxMute = localStorage.getItem("dse_quest_sfx_mute") === "1";
        initBgmMute = localStorage.getItem("dse_quest_bgm_mute") === "1";
        const savedMaster = parseFloat(localStorage.getItem("dse_quest_master_vol"));
        if (!Number.isNaN(savedMaster)) {
            initMasterVol = clampVol(savedMaster);
            initBgmVol = initMasterVol;
            initSfxVol = initMasterVol;
        }
        const savedBgm = parseFloat(localStorage.getItem("dse_quest_bgm_vol"));
        if (!Number.isNaN(savedBgm)) initBgmVol = clampVol(savedBgm);
        const savedSfx = parseFloat(localStorage.getItem("dse_quest_sfx_vol"));
        if (!Number.isNaN(savedSfx)) initSfxVol = clampVol(savedSfx);
    } catch (_) {}

    const SFX = {
        ctx: null,
        muted: initSfxMute,
        bgmMuted: initBgmMute,
        masterVol: initMasterVol,
        bgmVol: initBgmVol,
        sfxVol: initSfxVol,
        bgmTimer: null,
        bgmZone: "",
        bgmStep: 0,
        bgmAudios: {},
        bgmFailed: {},
        bgmCurrentKey: "",
        bgmBossActive: false,
        bgmCombatActive: false,
        bgmDucked: false,
        bgmStarted: false,
        bgmFadeTimer: null,
        bgmRateTimer: null,
        bgmVisBound: false,
        combatPulseTimer: null,
        combatPulseStep: 0,
        ambientZone: "",
        ambientNodes: null,
        ambientChirpTimer: null,
        isMuted() { return this.muted; },
        isBgmMuted() { return this.bgmMuted; },
        getBgmState() { return this.bgmBossActive ? "boss" : (this.bgmCombatActive ? "combat" : "explore"); },
        getBgmVolume() { return this.bgmVol; },
        getSfxVolume() { return this.sfxVol; },
        getMasterVolume() { return this.masterVol; },
        getAudioStatus() {
            const z = this.ambientZone || this.bgmZone || "zone1";
            const prof = AMBIENT_PROFILES[z] || AMBIENT_PROFILES.zone1;
            return {
                bgmState: this.getBgmState(),
                bgmZone: this.bgmZone || "",
                bgmCurrentKey: this.bgmCurrentKey || "",
                ambientZone: this.ambientZone || "",
                ambientProfile: prof.name,
                bgmVol: Number(this.bgmVol.toFixed(2)),
                sfxVol: Number(this.sfxVol.toFixed(2)),
                bgmMuted: !!this.bgmMuted,
                muted: !!this.muted,
                bgmDucked: !!this.bgmDucked,
                preloadMode: "none"
            };
        },
        _syncAmbientGain(tau) {
            if (!this.ambientNodes || !this.ambientNodes.gain || !this.ctx) return;
            const z = this.ambientZone || "zone1";
            const prof = AMBIENT_PROFILES[z] || AMBIENT_PROFILES.zone1;
            const duckMul = this.bgmDucked ? 0.34 : 1.0;
            const target = (this.muted || this.bgmMuted || !this.ambientZone) ? 0.0001 : prof.vol * duckMul * Math.max(0.0, this.bgmVol);
            try { this.ambientNodes.gain.gain.setTargetAtTime(target, this.ctx.currentTime, tau || 0.22); } catch (_) {}
        },
        setBgmVolume(v) {
            this.bgmVol = clampVol(v);
            this.masterVol = this.bgmVol;
            try { localStorage.setItem("dse_quest_bgm_vol", String(this.bgmVol.toFixed(2))); } catch (_) {}
            if (this.bgmCurrentKey && this.bgmAudios[this.bgmCurrentKey]) {
                try { this.bgmAudios[this.bgmCurrentKey].volume = clampVol(this._getTargetBgmVol()); } catch (_) {}
            }
            this._syncAmbientGain(0.15);
            return this.bgmVol;
        },
        setSfxVolume(v) {
            this.sfxVol = clampVol(v);
            try { localStorage.setItem("dse_quest_sfx_vol", String(this.sfxVol.toFixed(2))); } catch (_) {}
            return this.sfxVol;
        },
        setMasterVolume(v) {
            const val = clampVol(v);
            this.masterVol = val;
            this.bgmVol = val;
            this.sfxVol = val;
            try {
                localStorage.setItem("dse_quest_master_vol", String(val.toFixed(2)));
                localStorage.setItem("dse_quest_bgm_vol", String(val.toFixed(2)));
                localStorage.setItem("dse_quest_sfx_vol", String(val.toFixed(2)));
            } catch (_) {}
            if (this.bgmCurrentKey && this.bgmAudios[this.bgmCurrentKey]) {
                try { this.bgmAudios[this.bgmCurrentKey].volume = clampVol(this._getTargetBgmVol()); } catch (_) {}
            }
            this._syncAmbientGain(0.15);
            return this.masterVol;
        },
        _getTargetBgmVol() {
            const base = this.bgmDucked ? BGM_DUCK_VOL : ((!this.bgmBossActive && this.bgmCombatActive) ? BGM_COMBAT_VOL : BGM_BASE_VOL);
            return base * this.bgmVol;
        },
        _clearFade() {
            if (this.bgmFadeTimer) {
                try { clearInterval(this.bgmFadeTimer); } catch (_) {}
                this.bgmFadeTimer = null;
            }
        },
        _clearRateFade() {
            if (this.bgmRateTimer) {
                try { clearInterval(this.bgmRateTimer); } catch (_) {}
                this.bgmRateTimer = null;
            }
        },
        _rampPlaybackRate(audio, targetRate, durationMs) {
            this._clearRateFade();
            if (!audio) return;
            const target = Math.max(0.85, Math.min(1.2, Number(targetRate) || 1.0));
            const start = Math.max(0.85, Math.min(1.2, Number(audio.playbackRate) || 1.0));
            if (Math.abs(target - start) < 0.002 || typeof setInterval !== "function") {
                try { audio.playbackRate = target; } catch (_) {}
                return;
            }
            const steps = Math.max(1, Math.round((durationMs || 420) / 40));
            let i = 0;
            this.bgmRateTimer = setInterval(() => {
                i++;
                const t = Math.min(1, i / steps);
                try { audio.playbackRate = start + (target - start) * t; } catch (_) {}
                if (t >= 1) this._clearRateFade();
            }, 40);
        },
        _stopCombatPulse() {
            if (this.combatPulseTimer) {
                try { clearInterval(this.combatPulseTimer); } catch (_) {}
                this.combatPulseTimer = null;
            }
        },
        _startCombatPulse() {
            this._stopCombatPulse();
            if (!this.bgmCombatActive || this.bgmBossActive || this.muted || this.bgmMuted || !this.bgmStarted || typeof setInterval !== "function") return;
            this.combatPulseStep = 0;
            const beatMs = this.bgmZone === "zone4" ? 310 : this.bgmZone === "zone3" ? 345 : 325;
            this.combatPulseTimer = setInterval(() => {
                if (!this.bgmCombatActive || this.bgmBossActive || this.muted || this.bgmMuted || this.bgmDucked || !this.ctx || (typeof document !== "undefined" && document.hidden)) return;
                if (this.bgmVol <= 0.01) return;
                const s = this.combatPulseStep % 8;
                // 柔和戰鼓低頻脈動（不搶主旋律、強化戰鬥臨場感）
                if (s === 0 || s === 4) this._tone(108, 46, 0.14, "sine", 0.048, "bgm");
                else if (s === 6) this._tone(96, 48, 0.11, "sine", 0.032, "bgm");
                if (s === 2 || s === 6) this._noise(0.038, 3400, 0.012, "bgm");
                this.combatPulseStep++;
            }, beatMs);
        },
        _ensureVisListener() {
            if (this.bgmVisBound || typeof document === "undefined" || typeof document.addEventListener !== "function") return;
            this.bgmVisBound = true;
            document.addEventListener("visibilitychange", () => {
                const cur = this.bgmCurrentKey ? this.bgmAudios[this.bgmCurrentKey] : null;
                if (document.hidden) {
                    if (cur && !cur.paused) {
                        try { cur.pause(); } catch (_) {}
                    }
                    this._stopCombatPulse();
                } else if (this.bgmStarted && !this.muted && !this.bgmMuted) {
                    if (cur && cur.paused) {
                        try { cur.volume = clampVol(this._getTargetBgmVol()); } catch (_) {}
                        const p = cur.play();
                        if (p && typeof p.catch === "function") p.catch(() => {});
                    }
                    if (this.bgmCombatActive && !this.bgmBossActive) this._startCombatPulse();
                }
            });
        },
        _getOrCreateAudio(key) {
            if (typeof Audio !== "function" || !BGM_TRACKS[key] || this.bgmFailed[key]) return null;
            if (this.bgmAudios[key]) return this.bgmAudios[key];
            const a = new Audio(BGM_TRACKS[key]);
            a.loop = true;
            a.preload = "none";
            a.volume = 0;
            try { a.playsInline = true; } catch (_) {}
            if (typeof a.addEventListener === "function") {
                a.addEventListener("error", () => {
                    this.bgmFailed[key] = true;
                    const activeKey = this.bgmBossActive ? "boss" : (this.bgmZone || "zone1");
                    if (activeKey === key && this.bgmStarted && !this.muted && !this.bgmMuted) {
                        this._startSynthBGM(this.bgmZone || "zone1");
                    }
                });
            }
            this.bgmAudios[key] = a;
            return a;
        },
        _pauseAllAudios(resetBoss) {
            Object.keys(this.bgmAudios).forEach((k) => {
                const a = this.bgmAudios[k];
                if (!a) return;
                try { a.pause(); } catch (_) {}
                if (resetBoss && k === "boss") {
                    try { a.currentTime = 0; } catch (_) {}
                }
            });
        },
        _fadeSingleVolume(audio, targetVol, durationMs) {
            this._clearFade();
            if (!audio) return;
            const target = clampVol(targetVol);
            if (typeof setInterval !== "function") {
                try { audio.volume = target; } catch (_) {}
                return;
            }
            const startVol = clampVol(audio.volume);
            const steps = Math.max(1, Math.round((durationMs || 280) / 40));
            let i = 0;
            this.bgmFadeTimer = setInterval(() => {
                i++;
                const t = Math.min(1, i / steps);
                try { audio.volume = clampVol(startVol + (target - startVol) * t); } catch (_) {}
                if (t >= 1) this._clearFade();
            }, 40);
        },
        _playActiveTrack() {
            const key = this.bgmBossActive ? "boss" : (this.bgmZone || "zone1");
            this._stopSynthBGM();
            if (this.muted || this.bgmMuted || !this.bgmStarted) {
                this._clearFade();
                this._clearRateFade();
                this._stopCombatPulse();
                this._pauseAllAudios(false);
                this.bgmCurrentKey = "";
                return;
            }
            this._ensureVisListener();
            const targetVol = this._getTargetBgmVol();
            const targetRate = (!this.bgmBossActive && this.bgmCombatActive) ? 1.055 : 1.0;
            if (key === this.bgmCurrentKey) {
                const cur = this.bgmAudios[key];
                if (cur && !cur.paused) {
                    this._fadeSingleVolume(cur, targetVol, 380);
                    this._rampPlaybackRate(cur, targetRate, 420);
                    if (this.bgmCombatActive && !this.bgmBossActive) this._startCombatPulse();
                    else this._stopCombatPulse();
                    return;
                }
            }
            const nextAudio = this._getOrCreateAudio(key);
            if (!nextAudio) {
                this.bgmCurrentKey = "";
                this._startSynthBGM(this.bgmZone || "zone1");
                if (this.bgmCombatActive && !this.bgmBossActive) this._startCombatPulse();
                else this._stopCombatPulse();
                return;
            }

            const prevKey = this.bgmCurrentKey;
            const prevAudio = (prevKey && prevKey !== key) ? this.bgmAudios[prevKey] : null;
            this.bgmCurrentKey = key;
            this._clearFade();
            this._clearRateFade();

            // 先確認沒有其它殘留音軌在播
            Object.keys(this.bgmAudios).forEach((k) => {
                if (k !== key && k !== prevKey) {
                    const other = this.bgmAudios[k];
                    if (other && !other.paused) {
                        try { other.pause(); } catch (_) {}
                    }
                }
            });

            try { nextAudio.volume = 0; nextAudio.playbackRate = targetRate; } catch (_) {}
            const playPromise = (typeof nextAudio.play === "function") ? nextAudio.play() : null;
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch((err) => {
                    if (err && err.name === "NotAllowedError") {
                        return;
                    }
                    this.bgmFailed[key] = true;
                    if (this.bgmCurrentKey === key) {
                        this.bgmCurrentKey = "";
                        if (this.bgmStarted && !this.muted && !this.bgmMuted) {
                            this._startSynthBGM(this.bgmZone || "zone1");
                        }
                    }
                });
            }

            if (this.bgmCombatActive && !this.bgmBossActive) this._startCombatPulse();
            else this._stopCombatPulse();

            const prevStartVol = prevAudio ? clampVol(prevAudio.volume) : 0;
            if (typeof setInterval !== "function") {
                if (prevAudio) {
                    try { prevAudio.volume = 0; prevAudio.pause(); } catch (_) {}
                    if (prevKey === "boss") { try { prevAudio.currentTime = 0; } catch (_) {} }
                }
                try { nextAudio.volume = clampVol(targetVol); } catch (_) {}
                return;
            }

            const steps = 15; // 15 * 40ms = 600ms crossfade
            let i = 0;
            this.bgmFadeTimer = setInterval(() => {
                i++;
                const t = Math.min(1, i / steps);
                if (prevAudio) {
                    try { prevAudio.volume = clampVol(prevStartVol * (1 - t)); } catch (_) {}
                }
                try { nextAudio.volume = clampVol(this._getTargetBgmVol() * t); } catch (_) {}
                if (t >= 1) {
                    this._clearFade();
                    if (prevAudio) {
                        try { prevAudio.pause(); } catch (_) {}
                        if (prevKey === "boss") { try { prevAudio.currentTime = 0; } catch (_) {} }
                    }
                }
            }, 40);
        },
        unlock() {
            if (this.ctx) {
                if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
            } else {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (AC) this.ctx = new AC();
            }
            if (this.bgmStarted && !this.muted && !this.bgmMuted) {
                const key = this.bgmBossActive ? "boss" : (this.bgmZone || "zone1");
                const cur = this.bgmAudios[key];
                if (!cur || cur.paused) this._playActiveTrack();
                if (this.bgmCombatActive && !this.bgmBossActive && !this.combatPulseTimer) this._startCombatPulse();
            }
            if (this.ambientZone && !this.muted && !this.bgmMuted && !this.ambientNodes) {
                this.startAmbient(this.ambientZone);
            }
        },
        toggleMute() {
            this.muted = !this.muted;
            try { localStorage.setItem("dse_quest_sfx_mute", this.muted ? "1" : "0"); } catch (_) {}
            if (this.muted) {
                this._clearFade();
                this._clearRateFade();
                this._stopCombatPulse();
                this._stopSynthBGM();
                this._pauseAllAudios(false);
                this.stopAmbient();
                this.bgmCurrentKey = "";
            } else if (this.bgmStarted && !this.bgmMuted) {
                this._playActiveTrack();
                if (this.ambientZone) this.startAmbient(this.ambientZone);
            }
            return this.muted;
        },
        _stopSynthBGM() {
            if (this.bgmTimer) {
                try { clearInterval(this.bgmTimer); } catch (_) {}
                this.bgmTimer = null;
            }
        },
        _startSynthBGM(zoneId) {
            this._stopSynthBGM();
            if (this.muted || this.bgmMuted || !this.bgmStarted || typeof setInterval !== "function") return;
            const z = zoneId || this.bgmZone || "zone1";
            const SCALES = {
                zone1: [261.6, 293.7, 329.6, 392.0, 440.0, 392.0, 329.6, 293.7],
                zone2: [220.0, 233.1, 277.2, 293.7, 329.6, 293.7, 277.2, 233.1],
                zone3: [523.3, 587.3, 659.3, 784.0, 659.3, 587.3, 493.9, 523.3],
                zone4: [146.8, 164.8, 174.6, 220.0, 174.6, 155.6, 146.8, 130.8],
                zone5: [220.0, 261.6, 329.6, 311.1, 293.7, 261.6, 246.9, 220.0]
            };
            const notes = SCALES[z] || SCALES.zone1;
            const wave = z === "zone4" ? "triangle" : z === "zone3" ? "sine" : "triangle";
            const tempoMs = this.bgmBossActive ? 390 : (this.bgmCombatActive ? 460 : 680);
            this.bgmStep = 0;
            this.bgmTimer = setInterval(() => {
                if (this.muted || this.bgmMuted || !this.ctx || (typeof document !== "undefined" && document.hidden)) return;
                const f = notes[this.bgmStep % notes.length];
                const vol = this.bgmDucked ? 0.008 : (this.bgmCombatActive ? 0.030 : (z === "zone3" ? 0.018 : 0.024));
                this._tone(f, f * 0.998, this.bgmCombatActive ? 0.36 : 0.56, wave, vol, "bgm");
                this.bgmStep++;
            }, tempoMs);
        },
        stopBGM() {
            this.bgmStarted = false;
            this.bgmCombatActive = false;
            this._stopCombatPulse();
            this._stopSynthBGM();
            this._clearFade();
            this._clearRateFade();
            this._pauseAllAudios(true);
            this.bgmCurrentKey = "";
        },
        startBGM(zoneId) {
            this.bgmZone = zoneId || "zone1";
            this.bgmStarted = true;
            this._playActiveTrack();
        },
        setCombatState(active) {
            const next = !!active;
            if (next === this.bgmCombatActive) return;
            this.bgmCombatActive = next;
            if (!this.bgmStarted || this.muted || this.bgmMuted || this.bgmBossActive) return;
            const cur = this.bgmCurrentKey ? this.bgmAudios[this.bgmCurrentKey] : null;
            if (cur && !cur.paused) {
                this._fadeSingleVolume(cur, this._getTargetBgmVol(), 440);
                this._rampPlaybackRate(cur, next ? 1.055 : 1.0, 440);
            } else if (this.bgmTimer) {
                this._startSynthBGM(this.bgmZone || "zone1");
            }
            if (next) this._startCombatPulse();
            else this._stopCombatPulse();
        },
        setBossBattle(active) {
            const next = !!active;
            if (next === this.bgmBossActive) return;
            this.bgmBossActive = next;
            if (next) this._stopCombatPulse();
            if (this.bgmStarted) this._playActiveTrack();
        },
        duckBGM(duck) {
            const next = !!duck;
            if (next === this.bgmDucked) return;
            this.bgmDucked = next;
            this._syncAmbientGain(0.25);
            if (!this.bgmStarted || this.muted || this.bgmMuted) return;
            const cur = this.bgmCurrentKey ? this.bgmAudios[this.bgmCurrentKey] : null;
            if (cur && !cur.paused) {
                this._fadeSingleVolume(cur, this._getTargetBgmVol(), 280);
            }
        },
        toggleBGM() {
            this.bgmMuted = !this.bgmMuted;
            try { localStorage.setItem("dse_quest_bgm_mute", this.bgmMuted ? "1" : "0"); } catch (_) {}
            this._playActiveTrack();
            if (this.bgmMuted) this.stopAmbient();
            else if (this.ambientZone && !this.muted) this.startAmbient(this.ambientZone);
            return this.bgmMuted;
        },
        _getChannelGain(channel) {
            if (channel === "bgm" || channel === "ambient") return this.bgmVol;
            return this.sfxVol;
        },
        _tone(freqStart, freqEnd, dur, type, gainPeak, channel) {
            if (this.muted || !this.ctx) return;
            if ((channel === "bgm" || channel === "ambient") && this.bgmMuted) return;
            const chVol = this._getChannelGain(channel);
            if (chVol <= 0.001) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = type || "triangle";
            osc.frequency.setValueAtTime(freqStart, now);
            if (freqEnd !== freqStart) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + dur);
            }
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime((gainPeak || 0.12) * chVol, now + 0.015);
            g.gain.exponentialRampToValueAtTime(0.001, now + dur);
            osc.connect(g);
            g.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.02);
        },
        _noise(dur, filterFreq, gainPeak, channel) {
            if (this.muted || !this.ctx) return;
            if ((channel === "bgm" || channel === "ambient") && this.bgmMuted) return;
            const chVol = this._getChannelGain(channel);
            if (chVol <= 0.001) return;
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
            g.gain.setValueAtTime((gainPeak || 0.08) * chVol, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + dur);
            src.connect(flt);
            flt.connect(g);
            g.connect(this.ctx.destination);
            src.start(now);
        },
        uiClick() {
            this._tone(720, 860, 0.042, "sine", 0.05);
        },
        uiClose() {
            this._tone(520, 350, 0.055, "sine", 0.045);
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
        jump() { this._tone(220, 440, 0.14, "sine", 0.07); },
        roll() {
            this._noise(0.22, 520, 0.07);
            this._tone(160, 95, 0.18, "triangle", 0.04);
        },
        shieldUp() { this._tone(420, 560, 0.09, "triangle", 0.06); },
        equip() {
            this._tone(520, 780, 0.08, "triangle", 0.08);
            setTimeout(() => this._tone(780, 1040, 0.11, "sine", 0.07), 55);
        },
        chime() {
            const notes = [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((f, idx) => setTimeout(() => this._tone(f, f, 0.28, "sine", 0.065), idx * 70));
        },
        badgeEarn() {
            // 聖賢徽章專屬慶賀號角（暖厚低五度＋五音上揚旋律）
            this._tone(392.0, 392.0, 0.42, "triangle", 0.07);
            const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5];
            fanfare.forEach((f, i) => setTimeout(() => this._tone(f, f * 1.015, i === 4 ? 0.52 : 0.24, i % 2 === 0 ? "triangle" : "sine", i === 4 ? 0.10 : 0.082), i * 80));
            setTimeout(() => this._noise(0.14, 2600, 0.03), 320);
        },
        warn() {
            this._tone(660, 440, 0.14, "sawtooth", 0.06);
        },
        shieldBreak() {
            // 上揚感破防琶音＋清脆晶碎＋低頻撞擊
            this._tone(140, 55, 0.22, "sine", 0.11);
            const freqs = [440, 554.37, 659.25, 880, 1108.73, 1318.5];
            freqs.forEach((f, i) => setTimeout(() => this._tone(f, f * 1.14, 0.26, i % 2 === 0 ? "triangle" : "sine", 0.088), i * 32));
            this._noise(0.30, 2400, 0.095);
        },
        correctAnswer() {
            [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => setTimeout(() => this._tone(f, f, 0.22, "sine", 0.085), i * 55));
        },
        wrongAnswer() {
            this.wrong();
        },
        levelUp() {
            const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.5];
            notes.forEach((f, i) => setTimeout(() => this._tone(f, f * 1.02, 0.34, "triangle", 0.09), i * 70));
        },
        chestOpen() {
            [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => setTimeout(() => this._tone(f, f * 1.03, 0.3, "sine", 0.08), i * 60));
            this._noise(0.18, 1600, 0.05);
        },
        stopAmbient() {
            if (this.ambientChirpTimer) {
                try { clearInterval(this.ambientChirpTimer); } catch (_) {}
                this.ambientChirpTimer = null;
            }
            const nodes = this.ambientNodes;
            this.ambientNodes = null;
            if (!nodes) return;
            const ctx = this.ctx;
            const stopAll = () => {
                (nodes.stoppables || []).forEach((n) => {
                    try { n.stop(); } catch (_) {}
                });
            };
            if (nodes.gain && ctx && typeof setTimeout === "function") {
                try { nodes.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); } catch (_) {}
                setTimeout(stopAll, 190);
            } else {
                stopAll();
            }
        },
        startAmbient(zoneId) {
            this.ambientZone = zoneId || "zone1";
            this.stopAmbient();
            if (this.muted || this.bgmMuted || !this.ctx || typeof document === "undefined") return;
            try {
                const ctx = this.ctx;
                const sr = ctx.sampleRate;
                const len = sr * 2;
                const buf = ctx.createBuffer(1, len, sr);
                const d = buf.getChannelData(0);
                let last = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    last = (last + 0.04 * white) / 1.04;
                    d[i] = last * 2.8;
                }
                const stoppables = [];
                const prof = AMBIENT_PROFILES[this.ambientZone] || AMBIENT_PROFILES.zone1;
                const duckMul = this.bgmDucked ? 0.34 : 1.0;

                const masterAmb = ctx.createGain();
                masterAmb.gain.setValueAtTime(0.0001, ctx.currentTime);
                masterAmb.gain.setTargetAtTime(prof.vol * duckMul * this.bgmVol, ctx.currentTime, 0.14);
                masterAmb.connect(ctx.destination);

                // Base wind / terrain bed
                const src = ctx.createBufferSource();
                src.buffer = buf;
                src.loop = true;
                const flt = ctx.createBiquadFilter();
                flt.type = prof.type;
                flt.frequency.value = prof.freq;
                flt.Q.value = prof.q;
                src.connect(flt);
                flt.connect(masterAmb);
                src.start();
                stoppables.push(src);

                // Slow LFO wind sweep for living atmosphere
                if (prof.lfoFreq) {
                    const lfo = ctx.createOscillator();
                    lfo.type = "sine";
                    lfo.frequency.value = prof.lfoFreq;
                    const lfoGain = ctx.createGain();
                    lfoGain.gain.value = prof.type === "highpass" ? 260 : 120;
                    lfo.connect(lfoGain);
                    lfoGain.connect(flt.frequency);
                    lfo.start();
                    stoppables.push(lfo);
                }

                // Zone 1: gentle babbling stream layer
                if (prof.streamFreq) {
                    const stSrc = ctx.createBufferSource();
                    stSrc.buffer = buf;
                    stSrc.loop = true;
                    const stFlt = ctx.createBiquadFilter();
                    stFlt.type = "bandpass";
                    stFlt.frequency.value = prof.streamFreq;
                    stFlt.Q.value = 1.8;
                    const stGain = ctx.createGain();
                    stGain.gain.value = (prof.streamVol / Math.max(0.01, prof.vol));
                    stSrc.connect(stFlt);
                    stFlt.connect(stGain);
                    stGain.connect(masterAmb);
                    stSrc.start();
                    stoppables.push(stSrc);
                }

                // Zone 3: faint icy wind whistle harmonic
                if (prof.whistleFreq) {
                    const wOsc = ctx.createOscillator();
                    wOsc.type = "sine";
                    wOsc.frequency.value = prof.whistleFreq;
                    const wGain = ctx.createGain();
                    wGain.gain.value = (prof.whistleVol / Math.max(0.01, prof.vol));
                    wOsc.connect(wGain);
                    wGain.connect(masterAmb);
                    wOsc.start();
                    stoppables.push(wOsc);
                }

                // Zone 4 / Zone 5: volcanic rumble / dark arcane fifth drone
                if (prof.droneFreq) {
                    const dOsc = ctx.createOscillator();
                    dOsc.type = prof.droneType || "sine";
                    dOsc.frequency.value = prof.droneFreq;
                    const dGain = ctx.createGain();
                    dGain.gain.value = (prof.droneVol / Math.max(0.01, prof.vol));
                    dOsc.connect(dGain);
                    dGain.connect(masterAmb);
                    dOsc.start();
                    stoppables.push(dOsc);
                    if (prof.droneFifth) {
                        const d2 = ctx.createOscillator();
                        d2.type = "sine";
                        d2.frequency.value = prof.droneFifth;
                        const d2g = ctx.createGain();
                        d2g.gain.value = dGain.gain.value * 0.55;
                        d2.connect(d2g);
                        d2g.connect(masterAmb);
                        d2.start();
                        stoppables.push(d2);
                    }
                }

                this.ambientNodes = { src, flt, gain: masterAmb, stoppables };

                // Kingdom-specific periodic accents
                const z = this.ambientZone;
                this.ambientChirpTimer = setInterval(() => {
                    if (this.muted || this.bgmMuted || !this.ctx || document.hidden || this.bgmDucked) return;
                    if (this.bgmVol <= 0.01) return;
                    if (z === "zone1") {
                        if (Math.random() > 0.5) return;
                        const base = 1720 + Math.random() * 380;
                        this._tone(base, base + 480, 0.085, "sine", 0.014, "ambient");
                        setTimeout(() => this._tone(base + 140, base + 620, 0.09, "sine", 0.011, "ambient"), 110);
                    } else if (z === "zone2") {
                        if (Math.random() > 0.42) return;
                        const cf = [440, 493.88, 554.37, 659.25][Math.floor(Math.random() * 4)];
                        this._tone(cf, cf * 0.996, 0.65, "sine", 0.010, "ambient");
                    } else if (z === "zone3") {
                        if (Math.random() > 0.48) return;
                        this._tone(1320 + Math.random() * 680, 1520, 0.45, "sine", 0.011, "ambient");
                    } else if (z === "zone4") {
                        if (Math.random() > 0.58) return;
                        this._noise(0.05, 1750 + Math.random() * 550, 0.018, "ambient");
                    } else if (z === "zone5") {
                        if (Math.random() > 0.44) return;
                        this._tone(196 + Math.random() * 24, 185, 0.95, "triangle", 0.012, "ambient");
                    }
                }, prof.accentMs || 3800);
            } catch (_) {}
        },
        linkTime() {
            this._tone(523.25, 1046.5, 0.22, "triangle", 0.11);
            setTimeout(() => this._tone(783.99, 1567.98, 0.34, "sine", 0.09), 90);
        },
        hurt() {
            this._tone(180, 72, 0.18, "sawtooth", 0.1);
        },
        wrong() {
            this._tone(240, 175, 0.2, "sawtooth", 0.08);
            setTimeout(() => this._tone(175, 125, 0.26, "sawtooth", 0.07), 130);
        },
        heal() {
            [523.25, 659.25, 987.77].forEach((f, i) => setTimeout(() => this._tone(f, f * 1.05, 0.22, "sine", 0.08), i * 65));
        }
    };

    DQ.Assets = {
        loadModel,
        loadTexture,
        preloadList,
        cancelPreload,
        cloneStatic,
        cloneSkinned,
        stylizeObject,
        normalizeToGround,
        createProceduralTextures,
        createContactShadow,
        setMaxAnisotropy,
        has: (url) => cache.has(url)
    };
    DQ.SFX = SFX;
})();
