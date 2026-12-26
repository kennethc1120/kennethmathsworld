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

        // 午後黃金斜陽方向（拉出修長電影感陰影）
        const sunDir = new THREE.Vector3(0.58, 0.46, 0.67).normalize();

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
                    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
                    col = mix(col, uTop, smoothstep(0.20, 0.88, h));
                    float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
                    col += uSunColor * pow(sunDot, 16.0) * 0.34;
                    col += vec3(1.0, 0.96, 0.84) * smoothstep(0.996, 0.999, sunDot) * 1.15;
                    gl_FragColor = vec4(col, 1.0);
                }
            `
        });
        const skyDome = new THREE.Mesh(new THREE.SphereGeometry(280, 32, 20), skyMat);
        scene.add(skyDome);

        // 生成輕量 PMREM 環境反射貼圖（僅非手機裝置啟用，避免 iOS WebGL VRAM 尖峰）
        if (THREE.PMREMGenerator && !CFG.IS_MOBILE) {
            try {
                const pmrem = new THREE.PMREMGenerator(renderer);
                const envScene = new THREE.Scene();
                envScene.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), skyMat.clone()));
                const groundBounce = new THREE.Mesh(
                    new THREE.PlaneGeometry(40, 40),
                    new THREE.MeshBasicMaterial({ color: 0x4b6278 })
                );
                groundBounce.rotation.x = -Math.PI / 2;
                groundBounce.position.y = -4;
                envScene.add(groundBounce);
                const sunDisc = new THREE.Mesh(
                    new THREE.SphereGeometry(2.2, 8, 8),
                    new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
                );
                sunDisc.position.copy(sunDir).multiplyScalar(14);
                envScene.add(sunDisc);
                scene.environment = pmrem.fromScene(envScene, 0.04).texture;
                pmrem.dispose();
            } catch (_) {}
        }

        // 柔邊蓬鬆手繪雲彩精靈（取代舊版幾何多面體雲！）
        const cloudGroup = new THREE.Group();
        const clouds = [];
        for (let i = 0; i < 18; i++) {
            const mat = new THREE.SpriteMaterial({
                map: procTex.cloudMap,
                transparent: true,
                opacity: 0.55 + (i % 4) * 0.08,
                depthWrite: false,
                fog: false
            });
            const sp = new THREE.Sprite(mat);
            const ang = (i / 18) * Math.PI * 2 + (i % 3) * 0.14;
            const dist = 70 + (i % 4) * 34;
            const scaleW = 36 + (i % 5) * 14;
            sp.scale.set(scaleW, scaleW * 0.42, 1);
            sp.position.set(Math.cos(ang) * dist, 38 + (i % 4) * 9, Math.sin(ang) * dist);
            sp.userData = { speed: 0.75 + (i % 5) * 0.25 };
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
        sunLight.shadow.mapSize.set(2048, 2048);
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

        const rimLight = new THREE.DirectionalLight(0x52b6ff, 0.28);
        rimLight.position.set(-52, 24, -56);
        scene.add(rimLight);

        // 選擇性暖金柔光後期管線（僅桌面高／中畫質啟用，手機及流暢模式自動關閉）
        let composer = null;
        let bloomPass = null;
        let bloomEnabled = false;
        if (!CFG.IS_MOBILE && THREE.EffectComposer && THREE.RenderPass && THREE.UnrealBloomPass && THREE.ShaderPass && THREE.GammaCorrectionShader) {
            try {
                composer = new THREE.EffectComposer(renderer);
                composer.addPass(new THREE.RenderPass(scene, camera));
                bloomPass = new THREE.UnrealBloomPass(
                    new THREE.Vector2(window.innerWidth, Math.max(1, window.innerHeight)),
                    0.15,
                    0.46,
                    0.94
                );
                composer.addPass(bloomPass);
                composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));
            } catch (_) {
                composer = null;
                bloomPass = null;
            }
        }

        let currentQuality = CFG.DEFAULT_QUALITY;

        function syncComposerSize() {
            if (!composer) return;
            const w = window.innerWidth;
            const h = Math.max(1, window.innerHeight);
            const pr = Math.min(window.devicePixelRatio || 1, (CFG.QUALITY_PRESETS[currentQuality] || CFG.QUALITY_PRESETS.medium).pixelRatio);
            try {
                composer.setPixelRatio(pr);
                composer.setSize(w, h);
                if (bloomPass) bloomPass.setSize(w, h);
            } catch (_) {}
        }

        function applyQuality(key) {
            const preset = CFG.QUALITY_PRESETS[key] || CFG.QUALITY_PRESETS.medium;
            currentQuality = preset.key;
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
            bloomEnabled = Boolean(composer && currentQuality !== "low");
            scene.fog.density = preset.fogDensity;
            camera.far = preset.far;
            camera.updateProjectionMatrix();
            resize();
            return preset;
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

            for (let i = 0; i < clouds.length; i++) {
                const c = clouds[i];
                c.position.x += c.userData.speed * dt;
                if (c.position.x > 190) c.position.x = -190;
            }
        }

        function applyZoneAtmosphere(zoneCfg) {
            if (!zoneCfg || !zoneCfg.sky) return;
            const sk = zoneCfg.sky;
            skyMat.uniforms.uTop.value.setHex(sk.top);
            skyMat.uniforms.uMid.value.setHex(sk.mid);
            skyMat.uniforms.uHorizon.value.setHex(sk.horizon);
            scene.background.setHex(sk.fog);
            scene.fog.color.setHex(sk.fog);
            sunLight.color.setHex(sk.sun);
            sunLight.intensity = sk.sunInt;
            hemiLight.color.setHex(sk.hemiTop);
            hemiLight.groundColor.setHex(sk.hemiBot);
            hemiLight.intensity = sk.hemiInt;
            renderer.toneMappingExposure = sk.exposure || 0.96;
        }

        window.addEventListener("resize", resize);
        window.addEventListener("orientationchange", () => setTimeout(resize, 120));
        applyQuality(currentQuality);

        return {
            renderer,
            scene,
            camera,
            sunLight,
            skyDome,
            applyQuality,
            applyZoneAtmosphere,
            resize,
            render,
            updateAtmosphere,
            getQuality: () => currentQuality
        };
    }

    DQ.createRenderer = createRenderer;
})();
