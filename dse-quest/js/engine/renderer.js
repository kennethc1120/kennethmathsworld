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
        renderer.toneMappingExposure = 1.1;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x9fd8ff);
        scene.fog = new THREE.FogExp2(0xade0ff, 0.0052);

        const camera = new THREE.PerspectiveCamera(56, window.innerWidth / Math.max(1, window.innerHeight), 0.35, 320);

        // 曠野之息漸層天空穹頂 + 太陽柔光盤
        const sunDir = new THREE.Vector3(0.45, 0.62, 0.64).normalize();
        const skyMat = new THREE.ShaderMaterial({
            side: THREE.BackSide,
            depthWrite: false,
            uniforms: {
                uTop: { value: new THREE.Color(0x2d7ed6) },
                uMid: { value: new THREE.Color(0x7ec9f5) },
                uHorizon: { value: new THREE.Color(0xfbeed0) },
                uSunDir: { value: sunDir.clone() },
                uSunColor: { value: new THREE.Color(0xfff4c2) }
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
                    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
                    col = mix(col, uTop, smoothstep(0.24, 0.92, h));
                    float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
                    col += uSunColor * pow(sunDot, 28.0) * 0.42;
                    col += vec3(1.0, 0.98, 0.9) * smoothstep(0.9965, 0.9992, sunDot) * 1.1;
                    gl_FragColor = vec4(col, 1.0);
                }
            `
        });
        const skyDome = new THREE.Mesh(new THREE.SphereGeometry(240, 28, 18), skyMat);
        scene.add(skyDome);

        // 飄動低多邊形雲群
        const cloudGroup = new THREE.Group();
        const cloudMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.95,
            metalness: 0.0,
            emissive: 0xdff2ff,
            emissiveIntensity: 0.22
        });
        const clouds = [];
        for (let i = 0; i < 14; i++) {
            const c = new THREE.Group();
            const puffs = 3 + (i % 3);
            for (let j = 0; j < puffs; j++) {
                const r = 4.2 + ((i * 7 + j * 13) % 5) * 0.85;
                const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), cloudMat);
                puff.position.set((j - puffs * 0.5) * 4.4, (j % 2) * 1.4, ((j * 3) % 3 - 1) * 1.8);
                puff.scale.set(1.25, 0.58, 0.95);
                c.add(puff);
            }
            const ang = (i / 14) * Math.PI * 2;
            const dist = 55 + (i % 4) * 28;
            c.position.set(Math.cos(ang) * dist, 38 + (i % 4) * 6.5, Math.sin(ang) * dist);
            c.userData = { speed: 0.6 + (i % 5) * 0.22 };
            cloudGroup.add(c);
            clouds.push(c);
        }
        scene.add(cloudGroup);

        // 三點暖陽打光
        const hemiLight = new THREE.HemisphereLight(0xaee6ff, 0x4d8a46, 0.86);
        scene.add(hemiLight);

        const sunLight = new THREE.DirectionalLight(0xfff1cc, 1.38);
        sunLight.position.copy(sunDir).multiplyScalar(68);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.set(2048, 2048);
        sunLight.shadow.bias = -0.0005;
        sunLight.shadow.normalBias = 0.04;
        const sc = sunLight.shadow.camera;
        sc.near = 8;
        sc.far = 165;
        sc.left = -36;
        sc.right = 36;
        sc.top = 36;
        sc.bottom = -36;
        scene.add(sunLight);
        scene.add(sunLight.target);

        const rimLight = new THREE.DirectionalLight(0x6ad9ff, 0.34);
        rimLight.position.set(-45, 22, -50);
        scene.add(rimLight);

        let currentQuality = CFG.DEFAULT_QUALITY;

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
            // 直屏手機自動加寬 FOV，確保能睇到主角同遠山風景
            camera.fov = aspect < 1 ? Math.min(72, 54 + (1 - aspect) * 28) : 56;
            camera.updateProjectionMatrix();
        }

        function updateAtmosphere(dt, focusPos) {
            skyDome.position.set(focusPos.x, 0, focusPos.z);
            sunLight.position.set(focusPos.x + sunDir.x * 68, focusPos.y + sunDir.y * 68, focusPos.z + sunDir.z * 68);
            sunLight.target.position.copy(focusPos);

            for (let i = 0; i < clouds.length; i++) {
                const c = clouds[i];
                c.position.x += c.userData.speed * dt;
                if (c.position.x > 165) c.position.x = -165;
            }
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
            resize,
            updateAtmosphere,
            getQuality: () => currentQuality
        };
    }

    DQ.createRenderer = createRenderer;
})();
