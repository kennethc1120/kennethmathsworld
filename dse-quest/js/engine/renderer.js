(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;

    function createRenderer(canvas) {
        const renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            powerPreference: "high-performance"
        });
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        // 降低曝光避免洗白，令色彩更濃厚電影感
        renderer.toneMappingExposure = 0.98;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        if (DQ.Assets.setMaxAnisotropy && renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === "function") {
            DQ.Assets.setMaxAnisotropy(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
        }

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x6daee2);
        scene.fog = new THREE.FogExp2(0x8ac4ec, 0.0034);

        const camera = new THREE.PerspectiveCamera(56, window.innerWidth / Math.max(1, window.innerHeight), 0.35, 360);

        const procTex = DQ.Assets.createProceduralTextures();

        // 午後黃金斜陽方向（依美術聖經 DQ.ART_BIBLE.sunDir 鎖定全王國統一主光方向）
        const abSun = (DQ.ART_BIBLE && DQ.ART_BIBLE.sunDir) || [0.58, 0.46, 0.67];
        const abRim = (DQ.ART_BIBLE && DQ.ART_BIBLE.rimDir) || [-52, 24, -56];
        const sunDir = new THREE.Vector3(abSun[0], abSun[1], abSun[2]).normalize();

        // 深邃《曠野之息》漸層天空穹頂
        const skyMat = new THREE.ShaderMaterial({
            side: THREE.BackSide,
            depthWrite: false,
            uniforms: {
                uTop: { value: new THREE.Color(0x1a56b0) },
                uMid: { value: new THREE.Color(0x4ca2e6) },
                uHorizon: { value: new THREE.Color(0xffd9a3) },
                uSunDir: { value: sunDir.clone() },
                uSunColor: { value: new THREE.Color(0xffe7aa) }
            },
            vertexShader: `
                varying vec3 vWorldDir;
                void main() {
                    vec4 wp = modelMatrix * vec4(position, 1.0);
                    vWorldDir = normalize(position);
                    gl_Position = projectionMatrix * viewMatrix * wp;
                }
            `,
            fragmentShader: `
                uniform vec3 uTop;
                uniform vec3 uMid;
                uniform vec3 uHorizon;
                uniform vec3 uSunDir;
                uniform vec3 uSunColor;
                varying vec3 vWorldDir;
                void main() {
                    float h = clamp(vWorldDir.y, 0.0, 1.0);
                    // P1：加強天頂至地平線色階對比＋柔和高空雲紋，防止上半部洗白
                    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.26, h));
                    col = mix(col, uTop * 0.86, smoothstep(0.22, 0.84, h));
                    float cloudBand = smoothstep(0.06, 0.22, h) * (1.0 - smoothstep(0.55, 0.85, h));
                    float cN = sin(vWorldDir.x * 7.5 + vWorldDir.z * 5.2) * cos(vWorldDir.z * 6.8 - vWorldDir.x * 4.4);
                    float cM = sin(vWorldDir.x * 15.0 - vWorldDir.z * 11.0) * 0.5 + 0.5;
                    float cloudMask = smoothstep(0.18, 0.72, cN * 0.5 + 0.5) * smoothstep(0.32, 0.78, cM) * cloudBand;
                    vec3 cloudCol = mix(uMid * 1.08, vec3(0.98, 0.99, 1.0), 0.72);
                    col = mix(col, cloudCol, cloudMask * 0.34);
                    float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
                    col += uSunColor * pow(sunDot, 16.0) * 0.28;
                    col += vec3(1.0, 0.96, 0.84) * smoothstep(0.996, 0.999, sunDot) * 0.95;
                    gl_FragColor = vec4(col, 1.0);
                }
            `
        });
        const skyDome = new THREE.Mesh(new THREE.SphereGeometry(280, 32, 20), skyMat);
        scene.add(skyDome);

        // 生成五區獨立快取 PMREM 環境反射貼圖（僅非手機裝置啟用，避免 iOS WebGL VRAM 尖峰）
        const zoneEnvCache = new Map();
        const pmremGen = (THREE.PMREMGenerator && !CFG.IS_MOBILE) ? new THREE.PMREMGenerator(renderer) : null;

        function getOrBuildZoneEnv(zoneCfg) {
            if (!pmremGen) return null;
            const key = (zoneCfg && zoneCfg.id) || "zone1";
            if (zoneEnvCache.has(key)) return zoneEnvCache.get(key);
            try {
                const envScene = new THREE.Scene();
                const sk = (zoneCfg && zoneCfg.sky) || null;
                const envSkyMat = skyMat.clone();
                if (sk) {
                    envSkyMat.uniforms.uTop.value.setHex(sk.top);
                    envSkyMat.uniforms.uMid.value.setHex(sk.mid);
                    envSkyMat.uniforms.uHorizon.value.setHex(sk.horizon);
                    envSkyMat.uniforms.uSunColor.value.setHex(sk.sun);
                }
                const envSkyGeo = new THREE.SphereGeometry(20, 16, 12);
                envScene.add(new THREE.Mesh(envSkyGeo, envSkyMat));
                const groundGeo = new THREE.PlaneGeometry(40, 40);
                const groundMat = new THREE.MeshBasicMaterial({ color: (sk && sk.hemiBot !== undefined) ? sk.hemiBot : 0x4b6278 });
                const groundBounce = new THREE.Mesh(groundGeo, groundMat);
                groundBounce.rotation.x = -Math.PI / 2;
                groundBounce.position.y = -4;
                envScene.add(groundBounce);
                const sunGeo = new THREE.SphereGeometry(2.2, 8, 8);
                const sunDiscMat = new THREE.MeshBasicMaterial({ color: (sk && sk.sun !== undefined) ? sk.sun : 0xfff3c4 });
                const sunDisc = new THREE.Mesh(sunGeo, sunDiscMat);
                sunDisc.position.copy(sunDir).multiplyScalar(14);
                envScene.add(sunDisc);

                const tex = pmremGen.fromScene(envScene, 0.04).texture;
                envSkyGeo.dispose(); envSkyMat.dispose();
                groundGeo.dispose(); groundMat.dispose();
                sunGeo.dispose(); sunDiscMat.dispose();
                zoneEnvCache.set(key, tex);
                return tex;
            } catch (_) {
                return null;
            }
        }

        const initEnv = getOrBuildZoneEnv((DQ.ZONES && DQ.ZONES.zone1) || { id: "zone1" });
        if (initEnv) scene.environment = initEnv;

        // 雙層柔邊蓬鬆手繪雲彩精靈（隨五大王國自動染色！）
        const cloudGroup = new THREE.Group();
        const clouds = [];
        for (let i = 0; i < 30; i++) {
            const isHigh = i >= 18;
            const mat = new THREE.SpriteMaterial({
                map: procTex.cloudMap,
                color: 0xfff8eb,
                transparent: true,
                opacity: isHigh ? (0.28 + (i % 3) * 0.06) : (0.52 + (i % 4) * 0.08),
                depthWrite: false,
                fog: false
            });
            const sp = new THREE.Sprite(mat);
            const ang = (i / (isHigh ? 12 : 18)) * Math.PI * 2 + (i % 3) * 0.14;
            const dist = isHigh ? (115 + (i % 4) * 28) : (70 + (i % 4) * 30);
            const scaleW = isHigh ? (54 + (i % 4) * 18) : (36 + (i % 5) * 14);
            sp.scale.set(scaleW, scaleW * (isHigh ? 0.30 : 0.42), 1);
            sp.position.set(Math.cos(ang) * dist, isHigh ? (58 + (i % 3) * 11) : (36 + (i % 4) * 9), Math.sin(ang) * dist);
            sp.userData = { speed: (isHigh ? 0.38 : 0.75) + (i % 5) * 0.22 };
            cloudGroup.add(sp);
            clouds.push(sp);
        }
        scene.add(cloudGroup);

        // 三點暖金高對比打光（壓低環境光沖刷，保留深邃立體陰影）
        const hemiLight = new THREE.HemisphereLight(0x7ebef5, 0x264424, 0.44);
        scene.add(hemiLight);

        const sunLight = new THREE.DirectionalLight(0xffdfb0, 1.88);
        sunLight.position.copy(sunDir).multiplyScalar(78);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.set(CFG.IS_MOBILE ? 1024 : 2048, CFG.IS_MOBILE ? 1024 : 2048);
        sunLight.shadow.bias = -0.0004;
        sunLight.shadow.normalBias = 0.028;
        const sc = sunLight.shadow.camera;
        sc.near = 10;
        sc.far = 190;
        sc.left = -30;
        sc.right = 30;
        sc.top = 30;
        sc.bottom = -30;
        scene.add(sunLight);
        scene.add(sunLight.target);

        const rimLight = new THREE.DirectionalLight(0x52b6ff, 0.26);
        rimLight.position.set(abRim[0], abRim[1], abRim[2]);
        scene.add(rimLight);

        // 整合型 FXAA 抗鋸齒 + 電影暖陽冷影調色 + 柔和暗角
        const GradeFXAAShader = {
            uniforms: {
                tDiffuse: { value: null },
                uResolution: { value: new THREE.Vector2(Math.max(1, window.innerWidth), Math.max(1, window.innerHeight)) },
                uVignette: { value: 0.13 },
                uSaturation: { value: 1.07 },
                uBossMood: { value: 0.0 }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform sampler2D tDiffuse;
                uniform vec2 uResolution;
                uniform float uVignette;
                uniform float uSaturation;
                uniform float uBossMood;
                varying vec2 vUv;

                float dqLuma(vec3 c) {
                    return dot(c, vec3(0.299, 0.587, 0.114));
                }

                void main() {
                    vec2 invRes = 1.0 / max(uResolution, vec2(1.0));
                    vec3 rgbM  = texture2D(tDiffuse, vUv).rgb;
                    vec3 rgbNW = texture2D(tDiffuse, vUv + vec2(-1.0, -1.0) * invRes).rgb;
                    vec3 rgbNE = texture2D(tDiffuse, vUv + vec2( 1.0, -1.0) * invRes).rgb;
                    vec3 rgbSW = texture2D(tDiffuse, vUv + vec2(-1.0,  1.0) * invRes).rgb;
                    vec3 rgbSE = texture2D(tDiffuse, vUv + vec2( 1.0,  1.0) * invRes).rgb;

                    float lumaM  = dqLuma(rgbM);
                    float lumaNW = dqLuma(rgbNW);
                    float lumaNE = dqLuma(rgbNE);
                    float lumaSW = dqLuma(rgbSW);
                    float lumaSE = dqLuma(rgbSE);
                    float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));
                    float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));

                    vec2 dir;
                    dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
                    dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));
                    float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) * 0.03125, 1.0 / 128.0);
                    float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
                    dir = clamp(dir * rcpDirMin, vec2(-4.0), vec2(4.0)) * invRes;

                    vec3 rgbA = 0.5 * (
                        texture2D(tDiffuse, vUv + dir * (1.0 / 3.0 - 0.5)).rgb +
                        texture2D(tDiffuse, vUv + dir * (2.0 / 3.0 - 0.5)).rgb
                    );
                    vec3 rgbB = rgbA * 0.5 + 0.25 * (
                        texture2D(tDiffuse, vUv + dir * -0.5).rgb +
                        texture2D(tDiffuse, vUv + dir *  0.5).rgb
                    );
                    float lumaB = dqLuma(rgbB);
                    vec3 col = (lumaB < lumaMin || lumaB > lumaMax) ? rgbA : rgbB;

                    // 輕微暖陽冷影平衡與飽和度微調（Boss 戰時強化冷暗位／暖重點對比）
                    float lum = dqLuma(col);
                    vec3 shadowTint = mix(vec3(-0.012, 0.002, 0.022), vec3(-0.022, 0.008, 0.036), uBossMood);
                    vec3 highTint   = mix(vec3( 0.020, 0.008, -0.012), vec3( 0.034, 0.014, -0.014), uBossMood);
                    col += mix(shadowTint, highTint, smoothstep(0.18, 0.85, lum)) * (0.72 + 0.28 * uBossMood);
                    col = mix(col, smoothstep(0.03, 0.98, col), uBossMood * 0.24);
                    col = mix(vec3(lum), col, uSaturation + uBossMood * 0.05);

                    // 柔和電影邊緣暗角
                    float dist = length((vUv - 0.5) * vec2(1.12, 1.0));
                    float vig = 1.0 - smoothstep(0.46, 1.08, dist) * uVignette;
                    col *= vig;

                    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
                }
            `
        };

        const isIOS = (function () {
            if (typeof navigator === "undefined") return false;
            const ua = navigator.userAgent || "";
            return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
        })();

        // 選擇性暖金柔光＋暗角後期管線（懶建立：手機／iOS 自動檔與低檔完全唔配置 offscreen render targets，大幅減低 VRAM 同 GPU 負擔）
        let composer = null;
        let bloomPass = null;
        let gradeFxaaPass = null;
        let bloomEnabled = false;
        function ensureComposer() {
            if (composer) return composer;
            if (!(THREE.EffectComposer && THREE.RenderPass && THREE.UnrealBloomPass && THREE.ShaderPass && THREE.GammaCorrectionShader)) return null;
            try {
                composer = new THREE.EffectComposer(renderer);
                composer.addPass(new THREE.RenderPass(scene, camera));
                const bScale = CFG.IS_MOBILE ? 0.5 : 1.0;
                bloomPass = new THREE.UnrealBloomPass(
                    new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth * bScale)), Math.max(1, Math.floor(window.innerHeight * bScale))),
                    0.12,
                    0.30,
                    0.95
                );
                composer.addPass(bloomPass);
                composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));
                gradeFxaaPass = new THREE.ShaderPass(GradeFXAAShader);
                composer.addPass(gradeFxaaPass);
                return composer;
            } catch (_) {
                composer = null;
                bloomPass = null;
                gradeFxaaPass = null;
                return null;
            }
        }

        function detectInitialAutoQuality() {
            if (!CFG.IS_MOBILE) return "high";
            if (isIOS) return "medium";
            const cores = (typeof navigator !== "undefined" && navigator.hardwareConcurrency) || 4;
            const mem = (typeof navigator !== "undefined" && navigator.deviceMemory) || 4;
            let gpuLow = false;
            try {
                const gl = renderer.getContext();
                const dbg = gl && gl.getExtension("WEBGL_debug_renderer_info");
                const rStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "") : "";
                if (/SwiftShader|llvmpipe|Mali-4|Mali-T|Adreno\s*(3|4|50)/i.test(rStr)) gpuLow = true;
            } catch (_) {}
            if (gpuLow || cores <= 2 || mem <= 2) return "low";
            if (cores >= 6 && mem >= 6) return "medium";
            return "medium";
        }

        let qualityMode = CFG.DEFAULT_QUALITY || "auto"; // "auto" | "high" | "medium" | "low"
        let currentQuality = qualityMode === "auto" ? detectInitialAutoQuality() : qualityMode;
        let drsScale = 1.0;
        let drsFrames = 0;
        let drsElapsed = 0;
        let drsLowStreak = 0;
        let drsHighStreak = 0;
        let drsCriticalStreak = 0;
        let autoDowngradeCb = null;
        let bossMoodTarget = 0;
        let bossMood = 0;
        let activeBiome = "plains";
        let baseHemiInt = 0.5;
        let baseSunInt = 1.9;
        let baseExposure = 0.96;
        let baseFogDensity = 0.0023;
        let zoneFogMult = 1.0;
        const baseFogColor = new THREE.Color(0x8ac4ec);
        const bossFogDark = new THREE.Color(0x0a1622);

        function setBossMood(active) {
            bossMoodTarget = active ? 1 : 0;
        }

        function setAutoDowngradeCallback(fn) {
            autoDowngradeCb = fn;
        }

        function syncComposerSize() {
            if (!composer) return;
            const w = window.innerWidth;
            const h = Math.max(1, window.innerHeight);
            const basePr = Math.min(window.devicePixelRatio || 1, (CFG.QUALITY_PRESETS[currentQuality] || CFG.QUALITY_PRESETS.medium).pixelRatio);
            const pr = Math.max(0.55, basePr * drsScale);
            try {
                composer.setPixelRatio(pr);
                composer.setSize(w, h);
                if (bloomPass) {
                    const bScale = CFG.IS_MOBILE ? 0.5 : 1.0;
                    bloomPass.setSize(Math.max(1, Math.floor(w * bScale)), Math.max(1, Math.floor(h * bScale)));
                }
                if (gradeFxaaPass && gradeFxaaPass.uniforms && gradeFxaaPass.uniforms.uResolution) {
                    gradeFxaaPass.uniforms.uResolution.value.set(Math.max(1, w * pr), Math.max(1, h * pr));
                }
            } catch (_) {}
        }

        function applyPixelRatio() {
            const preset = CFG.QUALITY_PRESETS[currentQuality] || CFG.QUALITY_PRESETS.medium;
            const basePr = Math.min(window.devicePixelRatio || 1, preset.pixelRatio);
            renderer.setPixelRatio(Math.max(0.55, basePr * drsScale));
            syncComposerSize();
        }

        function applyQuality(key, keepMode) {
            if (!keepMode) {
                qualityMode = (key === "auto" || CFG.QUALITY_PRESETS[key]) ? key : "auto";
            }
            const effKey = (key === "auto") ? detectInitialAutoQuality() : key;
            const preset = CFG.QUALITY_PRESETS[effKey] || CFG.QUALITY_PRESETS.medium;
            currentQuality = preset.key;
            drsScale = 1.0;
            drsLowStreak = 0; drsHighStreak = 0; drsCriticalStreak = 0;
            const pr = Math.min(window.devicePixelRatio || 1, preset.pixelRatio);
            renderer.setPixelRatio(pr);
            renderer.shadowMap.enabled = preset.shadows;
            sunLight.castShadow = preset.shadows;
            if (preset.shadows && sunLight.shadow.mapSize.x !== preset.shadowSize) {
                sunLight.shadow.mapSize.set(preset.shadowSize, preset.shadowSize);
                if (sunLight.shadow.map) {
                    sunLight.shadow.map.dispose();
                    sunLight.shadow.map = null;
                }
            }
            const wantBloom = Boolean(preset.bloomEnabled !== false && currentQuality !== "low" && !(isIOS && qualityMode === "auto"));
            bloomEnabled = wantBloom ? Boolean(ensureComposer()) : false;
            baseFogDensity = preset.fogDensity;
            scene.fog.density = preset.fogDensity * zoneFogMult;
            camera.far = preset.far;
            camera.updateProjectionMatrix();
            resize();
            return preset;
        }

        // 動態解像度調整（DRS）：跌幀平滑降解像度、回穩升返；自動檔持續嚴重跌幀自動降一級
        function updatePerformance(rawDt) {
            drsFrames++;
            drsElapsed += rawDt;
            if (drsElapsed < 1.0) return;
            const fps = drsFrames / drsElapsed;
            drsFrames = 0;
            drsElapsed = 0;

            const preset = CFG.QUALITY_PRESETS[currentQuality] || CFG.QUALITY_PRESETS.medium;
            const lowThresh = preset.targetFps <= 30 ? 23 : 48;
            const critThresh = preset.targetFps <= 30 ? 18 : 34;
            const highThresh = preset.targetFps <= 30 ? 28 : 56;

            if (fps < lowThresh) {
                drsLowStreak++;
                drsHighStreak = 0;
                if (fps < critThresh) drsCriticalStreak++;
                else drsCriticalStreak = 0;
                if (drsLowStreak >= 2 && drsScale > 0.60) {
                    drsScale = Math.max(0.60, +(drsScale - 0.10).toFixed(2));
                    drsLowStreak = 0;
                    applyPixelRatio();
                }
                if (qualityMode === "auto" && drsScale <= 0.65 && drsCriticalStreak >= 4) {
                    drsCriticalStreak = 0;
                    const nextKey = currentQuality === "high" ? "medium" : currentQuality === "medium" ? "low" : null;
                    if (nextKey) {
                        const np = applyQuality(nextKey, true);
                        if (typeof autoDowngradeCb === "function") autoDowngradeCb(np);
                    }
                }
            } else if (fps >= highThresh) {
                drsHighStreak++;
                drsLowStreak = 0;
                drsCriticalStreak = 0;
                if (drsHighStreak >= 4 && drsScale < 1.0) {
                    drsScale = Math.min(1.0, +(drsScale + 0.05).toFixed(2));
                    drsHighStreak = 0;
                    applyPixelRatio();
                }
            } else {
                drsLowStreak = Math.max(0, drsLowStreak - 1);
                drsCriticalStreak = 0;
            }
        }

        function resize() {
            const w = window.innerWidth;
            const h = Math.max(1, window.innerHeight);
            renderer.setSize(w, h, false);
            const aspect = w / h;
            camera.aspect = aspect;
            camera.fov = aspect < 1 ? Math.min(72, 54 + (1 - aspect) * 28) : 56;
            camera.updateProjectionMatrix();
            syncComposerSize();
        }

        function render() {
            if (bloomEnabled && composer) composer.render();
            else renderer.render(scene, camera);
        }

        function updateAtmosphere(dt, focusPos) {
            skyDome.position.set(focusPos.x, 0, focusPos.z);
            sunLight.position.set(focusPos.x + sunDir.x * 78, focusPos.y + sunDir.y * 78, focusPos.z + sunDir.z * 78);
            sunLight.target.position.copy(focusPos);

            bossMood += (bossMoodTarget - bossMood) * Math.min(1, dt * 2.2);
            hemiLight.intensity = baseHemiInt * (1 - 0.36 * bossMood);
            sunLight.intensity = baseSunInt * (1 + 0.10 * bossMood);
            renderer.toneMappingExposure = baseExposure * (1 - 0.06 * bossMood);
            bossFogDark.setHex(activeBiome === "volcano" ? 0x1c070b : activeBiome === "citadel" ? 0x0c061c : 0x091724);
            scene.fog.color.copy(baseFogColor).lerp(bossFogDark, bossMood * 0.34);
            scene.fog.density = baseFogDensity * zoneFogMult * (1 + 0.24 * bossMood);
            if (gradeFxaaPass && gradeFxaaPass.uniforms) {
                if (gradeFxaaPass.uniforms.uVignette) {
                    gradeFxaaPass.uniforms.uVignette.value = (activeBiome === "citadel" ? 0.20 : 0.13) + 0.20 * bossMood;
                }
                if (gradeFxaaPass.uniforms.uBossMood) {
                    gradeFxaaPass.uniforms.uBossMood.value = bossMood;
                }
            }
            if (bloomPass) {
                // 階段四美術聖經：嚴格控制發光上限，避免光暈洗白雪地／近鏡角色輪廓
                const cap = (DQ.ART_BIBLE && DQ.ART_BIBLE.bloomCap) || { explore: 0.14, citadel: 0.15, boss: 0.20, minThreshold: 0.89 };
                const baseBloom = activeBiome === "citadel" ? Math.min(cap.citadel, 0.15) : activeBiome === "volcano" ? Math.min(cap.explore, 0.13) : Math.min(cap.explore, 0.10);
                bloomPass.strength = Math.min(cap.boss, baseBloom + 0.06 * bossMood);
                bloomPass.threshold = Math.max(0.86, (activeBiome === "citadel" ? 0.90 : 0.95) - 0.04 * bossMood);
            }

            for (let i = 0; i < clouds.length; i++) {
                const c = clouds[i];
                c.position.x += c.userData.speed * dt;
                if (c.position.x > 190) c.position.x = -190;
            }
        }

        function applyZoneAtmosphere(zoneCfg) {
            if (!zoneCfg || !zoneCfg.sky) return;
            const sk = zoneCfg.sky;
            activeBiome = zoneCfg.biome || "plains";
            baseHemiInt = sk.hemiInt;
            baseSunInt = sk.sunInt;
            baseExposure = sk.exposure || 0.96;
            zoneFogMult = activeBiome === "snow" ? 0.62 : 1.0;
            baseFogColor.setHex(sk.fog);
            skyMat.uniforms.uTop.value.setHex(sk.top);
            skyMat.uniforms.uMid.value.setHex(sk.mid);
            skyMat.uniforms.uHorizon.value.setHex(sk.horizon);
            skyMat.uniforms.uSunColor.value.setHex(sk.sun);
            scene.background.setHex(sk.fog);
            scene.fog.color.setHex(sk.fog);
            scene.fog.density = baseFogDensity * zoneFogMult;
            sunLight.color.setHex(sk.sun);
            sunLight.intensity = sk.sunInt;
            hemiLight.color.setHex(sk.hemiTop);
            hemiLight.groundColor.setHex(sk.hemiBot);
            hemiLight.intensity = sk.hemiInt;
            renderer.toneMappingExposure = baseExposure;
            if (zoneCfg.palette) {
                if (zoneCfg.palette.rimColor !== undefined) rimLight.color.setHex(zoneCfg.palette.rimColor);
                if (zoneCfg.palette.rimInt !== undefined) rimLight.intensity = zoneCfg.palette.rimInt;
            }
            if (bloomPass) {
                const cap = (DQ.ART_BIBLE && DQ.ART_BIBLE.bloomCap) || { explore: 0.14, citadel: 0.15, boss: 0.20, minThreshold: 0.89 };
                bloomPass.strength = activeBiome === "citadel" ? Math.min(cap.citadel, 0.15) : activeBiome === "volcano" ? Math.min(cap.explore, 0.13) : Math.min(cap.explore, 0.10);
                bloomPass.threshold = activeBiome === "citadel" ? cap.minThreshold : 0.94;
            }
            const cTint = sk.cloudTint !== undefined ? sk.cloudTint : sk.horizon;
            for (let i = 0; i < clouds.length; i++) {
                if (clouds[i].material && clouds[i].material.color) clouds[i].material.color.setHex(cTint);
            }
            const envTex = getOrBuildZoneEnv(zoneCfg);
            if (envTex) scene.environment = envTex;
        }

        window.addEventListener("resize", resize);
        window.addEventListener("orientationchange", () => setTimeout(resize, 120));
        applyQuality(qualityMode);

        return {
            renderer,
            scene,
            camera,
            sunLight,
            skyDome,
            applyQuality,
            applyZoneAtmosphere,
            setBossMood,
            getBossMood: () => bossMood,
            setAutoDowngradeCallback,
            updatePerformance,
            getDrsScale: () => drsScale,
            getDrawCalls: () => (renderer.info && renderer.info.render) ? renderer.info.render.calls : 0,
            resize,
            render,
            updateAtmosphere,
            getArtBibleAudit: () => ({
                biome: activeBiome,
                sunDir: [Number(sunDir.x.toFixed(3)), Number(sunDir.y.toFixed(3)), Number(sunDir.z.toFixed(3))],
                exposure: Number(renderer.toneMappingExposure.toFixed(2)),
                bloomStrength: bloomPass ? Number(bloomPass.strength.toFixed(2)) : 0,
                bloomThreshold: bloomPass ? Number(bloomPass.threshold.toFixed(2)) : 0,
                fogColor: "#" + scene.fog.color.getHexString(),
                fogDensity: Number(scene.fog.density.toFixed(5)),
                rimColor: "#" + rimLight.color.getHexString()
            }),
            getEnvCacheSize: () => zoneEnvCache.size,
            getQuality: () => currentQuality,
            getQualityMode: () => qualityMode,
            getEffectiveQuality: () => currentQuality
        };
    }

    DQ.createRenderer = createRenderer;
})();
