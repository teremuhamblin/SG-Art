/* ==========================================================================
   SG@Art — Engine v1.3.0 (Stable)
   Atelier paramétrique • WebGPU → WebGL2 → Canvas 2D • Exports SVG/JSON
   Thèmes artisanaux • Accessibilité • Sobriété • Sécurité
   ========================================================================== */

"use strict";

(() => {
    /* ----------------------------------------------------------------------
       0. CONSTANTES & UTILITAIRES
       ---------------------------------------------------------------------- */
    const APP = Object.freeze({
        name: "SG@Art",
        version: "1.3.0",
        contactEmail: "contact@sg-art.fr", // À vérifier : adresse de réception réelle
        homeId: "home",
        studioId: "about",
        themeStorageKey: "sg-art:theme",
        svgNamespace: "http://www.w3.org/2000/svg",
        maxFps: 30
    });

    const LIMITS = Object.freeze({
        density: Object.freeze({ min: 4, max: 64, fallback: 16 }),
        seedLength: 32,
        defaultSeed: "SG-ART-120",
        nameLength: 80,
        emailLength: 254,
        messageMin: 5,
        messageMax: 1000
    });

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const byId = (id) => document.getElementById(id);

    const hexToRgb = (hex) => {
        const n = parseInt(hex.slice(1), 16);
        return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const rgba = (hex, alpha) => {
        const [r, g, b] = hexToRgb(hex).map((c) => Math.round(c * 255));
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const isLight = (hex) => {
        const [r, g, b] = hexToRgb(hex);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6;
    };

    const escapeXml = (value) =>
        String(value).replace(/[&<>"']/g, (c) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
        }[c]));

    const storage = {
        get(key) {
            try { return window.localStorage.getItem(key); } catch { return null; }
        },
        set(key, value) {
            try { window.localStorage.setItem(key, value); } catch { /* stockage indisponible */ }
        }
    };

    const init = () => {
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        let prefersReducedMotion = motionQuery.matches;
        motionQuery.addEventListener("change", (e) => {
            prefersReducedMotion = e.matches;
            renderer.requestRender();
            renderer.syncAnimationState();
        });

        /* ------------------------------------------------------------------
           1. THÈMES (palettes inspirées de l'artisanat textile)
           ------------------------------------------------------------------ */
        const THEMES = Object.freeze({
            mauve:     { label: "Mauve SG@Art",             bg: "#0f0a1f", a: "#8b5cf6", b: "#c4b5fd", knot: "#f5f3ff", bar: "#ede9fe" },
            ecru:      { label: "Fibre écrue & terracotta", bg: "#241b14", a: "#e8dcc8", b: "#c8714a", knot: "#fff8ec", bar: "#d9c7a5" },
            sauge:     { label: "Sauge & lin",              bg: "#16201c", a: "#a3b899", b: "#d9c8a9", knot: "#f4f1e6", bar: "#c9d6bf" },
            indigo:    { label: "Indigo & shibori",         bg: "#0a1226", a: "#6c8ee8", b: "#dfe7ff", knot: "#ffffff", bar: "#b9c9f5" },
            pastel:    { label: "Pastel doux (clair)",      bg: "#fbf7fb", a: "#a78bfa", b: "#f9a8d4", knot: "#6d28d9", bar: "#c4b5fd" },
            contraste: { label: "Contraste élevé",          bg: "#000000", a: "#ffffff", b: "#ffd60a", knot: "#ffffff", bar: "#ffffff" }
        });

        const DEFAULT_THEME = "mauve";
        let currentThemeKey = DEFAULT_THEME;
        let currentTheme = null;

        const themeSelect = byId("theme-select");

        function buildTheme(key) {
            const t = THEMES[key];
            return {
                key,
                ...t,
                rgb: {
                    bg: hexToRgb(t.bg), a: hexToRgb(t.a), b: hexToRgb(t.b),
                    knot: hexToRgb(t.knot), bar: hexToRgb(t.bar)
                }
            };
        }

        function applyTheme(key, { persist = true } = {}) {
            const safeKey = Object.hasOwn(THEMES, key) ? key : DEFAULT_THEME;
            currentThemeKey = safeKey;
            currentTheme = buildTheme(safeKey);

            const root = document.documentElement;
            root.dataset.theme = safeKey;
            root.style.setProperty("--sg-bg", currentTheme.bg);
            root.style.setProperty("--sg-accent", currentTheme.a);
            root.style.setProperty("--sg-accent-2", currentTheme.b);

            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute("content", currentTheme.bg);

            if (themeSelect && themeSelect.value !== safeKey) themeSelect.value = safeKey;
            if (persist) storage.set(APP.themeStorageKey, safeKey);

            renderer.requestRender();
        }

        function initThemeSelect() {
            if (!themeSelect) return;
            if (themeSelect.options.length === 0) {
                Object.entries(THEMES).forEach(([key, theme]) => {
                    const option = document.createElement("option");
                    option.value = key;
                    option.textContent = theme.label;
                    themeSelect.append(option);
                });
            }
            themeSelect.addEventListener("change", () => applyTheme(themeSelect.value));
        }

        function resolveInitialTheme() {
            const stored = storage.get(APP.themeStorageKey);
            if (stored && Object.hasOwn(THEMES, stored)) return stored;
            if (window.matchMedia("(prefers-contrast: more)").matches) return "contraste";
            return DEFAULT_THEME;
        }

        /* ------------------------------------------------------------------
           2. MOTEUR DE MOTIFS (graine déterministe & estimation de corde)
           ------------------------------------------------------------------ */
        const seedInput = byId("seed-input");
        const knotSelect = byId("knot-type");
        const densityRange = byId("density-range");
        const densityOut = byId("density-out");
        const ropeEstimate = byId("rope-estimate");

        const PRESETS = Object.freeze({
            suspension: { seed: "QUANTUM-SUSP-01", knot: "spiral", density: 20 },
            bracelet:   { seed: "GEO-BRACELET-07", knot: "flat",   density: 12 },
            wall:       { seed: "SG-WALL-ARCH-24", knot: "feston", density: 28 }
        });

        const KNOT_META = Object.freeze({
            flat:   { label: "Nœud plat structural", mode: 0, factor: 1.0 },
            spiral: { label: "Spirale hélicoïdale",  mode: 1, factor: 1.25 },
            feston: { label: "Feston architectural", mode: 2, factor: 1.38 }
        });

        function sanitizeSeed(raw) {
            const cleaned = String(raw ?? "")
                .trim()
                .replace(/[^a-zA-Z0-9_-]/g, "")
                .slice(0, LIMITS.seedLength);
            return cleaned || LIMITS.defaultSeed;
        }

        function hashSeed(str) {
            let h = 2166136261;
            for (let i = 0; i < str.length; i += 1) {
                h ^= str.charCodeAt(i);
                h = Math.imul(h, 16777619);
            }
            return (h >>> 0) / 4294967295;
        }

        function getPatternState() {
            const seed = sanitizeSeed(seedInput?.value);
            const knotKey = knotSelect && Object.hasOwn(KNOT_META, knotSelect.value) ? knotSelect.value : "flat";
            const knot = KNOT_META[knotKey];
            const rawDensity = Number(densityRange?.value);
            const density = Number.isFinite(rawDensity)
                ? clamp(Math.round(rawDensity), LIMITS.density.min, LIMITS.density.max)
                : LIMITS.density.fallback;
            const seedNorm = hashSeed(seed);

            // Estimation indicative : brins pairs et longueur totale en mètres
            const strands = Math.max(8, Math.round((density * 0.65 + seedNorm * 4) / 2) * 2);
            const meters = Number((strands * (1.15 + density * 0.045) * knot.factor).toFixed(1));

            return { seed, seedNorm, knotKey, knot, density, strands, meters };
        }

        let currentState = getPatternState();

        function updatePatternUI() {
            currentState = getPatternState();
            if (densityOut) densityOut.textContent = String(currentState.density);

            if (ropeEstimate) {
                ropeEstimate.replaceChildren();
                ropeEstimate.append("Estimation indicative : ");
                const bStrands = document.createElement("strong");
                bStrands.textContent = `${currentState.strands} brins`;
                const bMeters = document.createElement("strong");
                bMeters.textContent = `${currentState.meters.toLocaleString("fr-FR")} m`;
                ropeEstimate.append(bStrands, " • ~", bMeters, " de corde coton 4 mm");
            }
            renderer.requestRender();
        }

        [seedInput, knotSelect, densityRange].forEach((el) => {
            if (el) el.addEventListener("input", updatePatternUI);
        });

        function applyPreset(key) {
            if (!Object.hasOwn(PRESETS, key)) return;
            const preset = PRESETS[key];
            if (seedInput) seedInput.value = preset.seed;
            if (knotSelect) knotSelect.value = preset.knot;
            if (densityRange) densityRange.value = String(preset.density);
            updatePatternUI();
        }

        /* ------------------------------------------------------------------
           3. RENDU RÉSILIENT (WebGPU → WebGL2 → Canvas 2D)
           ------------------------------------------------------------------ */
        const gpuStatus = byId("gpu-status");
        if (gpuStatus && !gpuStatus.hasAttribute("aria-live")) gpuStatus.setAttribute("aria-live", "polite");

        const setGpuStatus = (label) => {
            if (gpuStatus) gpuStatus.textContent = `Moteur : ${label}`;
        };

        const WGSL = `
            struct Params {
                time: f32, density: f32, knotMode: f32, seedVal: f32,
                width: f32, height: f32, pad0: f32, pad1: f32,
                bg: vec4<f32>, colA: vec4<f32>, colB: vec4<f32>,
                colKnot: vec4<f32>, colBar: vec4<f32>,
            };
            @group(0) @binding(0) var<uniform> u: Params;

            @vertex
            fn vs_main(@builtin(vertex_index) idx: u32) -> @builtin(position) vec4<f32> {
                var pos = array<vec2<f32>, 3>(
                    vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0)
                );
                return vec4<f32>(pos[idx], 0.0, 1.0);
            }

            @fragment
            fn fs_main(@builtin(position) fragCoord: vec4<f32>) -> @location(0) vec4<f32> {
                let res = vec2<f32>(max(u.width, 1.0), max(u.height, 1.0));
                let uv = fragCoord.xy / res;
                let aspect = res.x / res.y;
                let p = vec2<f32>((uv.x - 0.5) * aspect, uv.y - 0.5);

                let bar = (1.0 - smoothstep(0.008, 0.022, abs(uv.y - 0.12))) * step(abs(p.x), 0.55);
                let cols = max(4.0, u.density * 0.45);
                let phase = u.seedVal * 6.2831 + u.time * 0.7;

                var wave = sin(p.y * (cols * 1.4) + phase) * 0.06;
                if (u.knotMode > 1.5) {
                    wave = abs(fract(p.y * cols * 0.25 + u.seedVal) - 0.5) * 0.22;
                } else if (u.knotMode > 0.5) {
                    wave = sin(p.y * cols * 1.8 + p.x * 8.0 + phase) * 0.08;
                }

                let gA = abs(fract((p.x + wave) * cols) - 0.5);
                let gB = abs(fract((p.x - wave) * cols) - 0.5);
                let maskY = smoothstep(0.11, 0.14, uv.y) * (1.0 - smoothstep(0.84, 0.90, uv.y));
                let maskX = 1.0 - smoothstep(0.45, 0.54, abs(p.x));

                let cordA = (1.0 - smoothstep(0.03, 0.14, gA)) * maskY * maskX;
                let cordB = (1.0 - smoothstep(0.03, 0.14, gB)) * maskY * maskX;
                let knot = clamp(cordA * cordB * 1.6, 0.0, 1.0);

                var col = u.bg.rgb;
                col = mix(col, u.colBar.rgb, clamp(bar, 0.0, 1.0));
                col = mix(col, u.colB.rgb, cordB * 0.75);
                col = mix(col, u.colA.rgb, cordA * 0.9);
                col = mix(col, u.colKnot.rgb, knot * 0.85);
                return vec4<f32>(col, 1.0);
            }`;

        const GLSL_VS = `#version 300 es
            void main() {
                vec2 pos[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
                gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
            }`;

        const GLSL_FS = `#version 300 es
            precision highp float;
            uniform float u_time;
            uniform float u_density;
            uniform float u_knotMode;
            uniform float u_seed;
            uniform vec2 u_res;
            uniform vec3 u_bg;
            uniform vec3 u_a;
            uniform vec3 u_b;
            uniform vec3 u_knot;
            uniform vec3 u_bar;
            out vec4 outColor;

            void main() {
                vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
                uv.y = 1.0 - uv.y;
                float aspect = u_res.x / max(u_res.y, 1.0);
                vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

                float bar = (1.0 - smoothstep(0.008, 0.022, abs(uv.y - 0.12))) * step(abs(p.x), 0.55);
                float cols = max(4.0, u_density * 0.45);
                float phase = u_seed * 6.2831 + u_time * 0.7;

                float wave = sin(p.y * (cols * 1.4) + phase) * 0.06;
                if (u_knotMode > 1.5) {
                    wave = abs(fract(p.y * cols * 0.25 + u_seed) - 0.5) * 0.22;
                } else if (u_knotMode > 0.5) {
                    wave = sin(p.y * cols * 1.8 + p.x * 8.0 + phase) * 0.08;
                }

                float gA = abs(fract((p.x + wave) * cols) - 0.5);
                float gB = abs(fract((p.x - wave) * cols) - 0.5);
                float maskY = smoothstep(0.11, 0.14, uv.y) * (1.0 - smoothstep(0.84, 0.90, uv.y));
                float maskX = 1.0 - smoothstep(0.45, 0.54, abs(p.x));

                float cordA = (1.0 - smoothstep(0.03, 0.14, gA)) * maskY * maskX;
                float cordB = (1.0 - smoothstep(0.03, 0.14, gB)) * maskY * maskX;
                float knot = clamp(cordA * cordB * 1.6, 0.0, 1.0);

                vec3 col = u_bg;
                col = mix(col, u_bar, clamp(bar, 0.0, 1.0));
                col = mix(col, u_b, cordB * 0.75);
                col = mix(col, u_a, cordA * 0.9);
                col = mix(col, u_knot, knot * 0.85);
                outColor = vec4(col, 1.0);
            }`;

        const renderer = (() => {
            let canvas = byId("macrame-canvas");
            let mode = "none"; // "webgpu" | "webgl2" | "2d" | "none"
            let rafId = null;
            let lastFrame = 0;
            let renderPending = false;
            let isCanvasVisible = true;
            let io = null;
            let ro = null;
            const startTime = performance.now();
            const frameInterval = 1000 / APP.maxFps;

            const gpu = { device: null, ctx: null, pipeline: null, buffer: null, bind: null };
            const glr = { gl: null, program: null, uniforms: null };
            let ctx2d = null;

            /* --- Gestion du canvas (un canvas ne change pas de type de contexte) --- */
            function observeCanvas() {
                io?.disconnect();
                ro?.disconnect();
                if (!canvas) return;
                if ("IntersectionObserver" in window) {
                    io = new IntersectionObserver((entries) => {
                        isCanvasVisible = entries[0].isIntersecting;
                        syncAnimationState();
                    }, { threshold: 0.05 });
                    io.observe(canvas);
                }
                if ("ResizeObserver" in window) {
                    ro = new ResizeObserver(() => requestRender());
                    ro.observe(canvas);
                }
            }

            function freshCanvas() {
                if (!canvas) return;
                const next = canvas.cloneNode(false);
                canvas.replaceWith(next);
                canvas = next;
                observeCanvas();
            }

            function resizeCanvas() {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const rect = canvas.getBoundingClientRect();
                const w = Math.max(320, Math.round((rect.width || 640) * dpr));
                const h = Math.max(240, Math.round((rect.height || 480) * dpr));
                if (canvas.width !== w || canvas.height !== h) {
                    canvas.width = w;
                    canvas.height = h;
                }
            }

            function buildUniforms(state, elapsed) {
                const t = currentTheme.rgb;
                return new Float32Array([
                    elapsed, state.density, state.knot.mode, state.seedNorm,
                    canvas.width, canvas.height, 0, 0,
                    ...t.bg, 1, ...t.a, 1, ...t.b, 1, ...t.knot, 1, ...t.bar, 1
                ]);
            }

            /* --- Initialisation des moteurs --- */
            async function initWebGPU() {
                if (!canvas || !window.isSecureContext || !("gpu" in navigator)) return false;
                try {
                    const adapter = await navigator.gpu.requestAdapter({ powerPreference: "low-power" });
                    if (!adapter) return false;
                    const device = await adapter.requestDevice();
                    const context = canvas.getContext("webgpu");
                    if (!context) return false;

                    const format = navigator.gpu.getPreferredCanvasFormat();
                    context.configure({ device, format, alphaMode: "opaque" });

                    const module = device.createShaderModule({ code: WGSL });
                    const pipeline = device.createRenderPipeline({
                        layout: "auto",
                        vertex: { module, entryPoint: "vs_main" },
                        fragment: { module, entryPoint: "fs_main", targets: [{ format }] },
                        primitive: { topology: "triangle-list" }
                    });
                    const buffer = device.createBuffer({
                        size: 112,
                        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
                    });
                    const bind = device.createBindGroup({
                        layout: pipeline.getBindGroupLayout(0),
                        entries: [{ binding: 0, resource: { buffer } }]
                    });

                    device.lost.then((info) => {
                        if (mode === "webgpu" && info.reason !== "destroyed") degrade();
                    });

                    Object.assign(gpu, { device, ctx: context, pipeline, buffer, bind });
                    mode = "webgpu";
                    setGpuStatus("WebGPU actif (éco-veille)");
                    return true;
                } catch {
                    return false;
                }
            }

            function compileShader(gl, type, src) {
                const shader = gl.createShader(type);
                gl.shaderSource(shader, src);
                gl.compileShader(shader);
                if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                    gl.deleteShader(shader);
                    return null;
                }
                return shader;
            }

            function initWebGL2() {
                if (!canvas) return false;
                try {
                    const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "low-power" });
                    if (!gl) return false;

                    const vs = compileShader(gl, gl.VERTEX_SHADER, GLSL_VS);
                    const fs = compileShader(gl, gl.FRAGMENT_SHADER, GLSL_FS);
                    if (!vs || !fs) return false;

                    const program = gl.createProgram();
                    gl.attachShader(program, vs);
                    gl.attachShader(program, fs);
                    gl.linkProgram(program);
                    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;

                    const names = ["time", "density", "knotMode", "seed", "res", "bg", "a", "b", "knot", "bar"];
                    const glNames = ["u_time", "u_density", "u_knotMode", "u_seed", "u_res", "u_bg", "u_a", "u_b", "u_knot", "u_bar"];
                    const uniforms = {};
                    names.forEach((n, i) => { uniforms[n] = gl.getUniformLocation(program, glNames[i]); });

                    canvas.addEventListener("webglcontextlost", (e) => {
                        e.preventDefault();
                        if (mode === "webgl2") degrade();
                    });

                    glr.gl = gl;
                    glr.program = program;
                    glr.uniforms = uniforms;
                    mode = "webgl2";
                    setGpuStatus("Repli WebGL2 actif");
                    return true;
                } catch {
                    return false;
                }
            }

            function init2D() {
                if (!canvas) return false;
                ctx2d = canvas.getContext("2d");
                if (!ctx2d) {
                    mode = "none";
                    setGpuStatus("aucun rendu disponible");
                    return false;
                }
                mode = "2d";
                setGpuStatus("Repli Canvas 2D actif");
                return true;
            }

            function releaseResources() {
                try { gpu.device?.destroy?.(); } catch { /* déjà libéré */ }
                Object.assign(gpu, { device: null, ctx: null, pipeline: null, buffer: null, bind: null });
                Object.assign(glr, { gl: null, program: null, uniforms: null });
                ctx2d = null;
            }

            function degrade() {
                const from = mode;
                if (from === "2d" || from === "none") return;
                mode = "none";
                stopLoop();
                releaseResources();
                if (from === "webgpu") {
                    freshCanvas();
                    if (initWebGL2()) { requestRender(); syncAnimationState(); return; }
                }
                freshCanvas();
                init2D();
                requestRender();
                syncAnimationState();
            }

            /* --- Dessin --- */
            function drawWebGPU(state, elapsed) {
                gpu.device.queue.writeBuffer(gpu.buffer, 0, buildUniforms(state, elapsed));
                const [r, g, b] = currentTheme.rgb.bg;
                const encoder = gpu.device.createCommandEncoder();
                const pass = encoder.beginRenderPass({
                    colorAttachments: [{
                        view: gpu.ctx.getCurrentTexture().createView(),
                        clearValue: { r, g, b, a: 1 },
                        loadOp: "clear",
                        storeOp: "store"
                    }]
                });
                pass.setPipeline(gpu.pipeline);
                pass.setBindGroup(0, gpu.bind);
                pass.draw(3);
                pass.end();
                gpu.device.queue.submit([encoder.finish()]);
            }

            function drawWebGL(state, elapsed) {
                const { gl, program, uniforms: u } = glr;
                const t = currentTheme.rgb;
                gl.viewport(0, 0, canvas.width, canvas.height);
                gl.useProgram(program);
                gl.uniform1f(u.time, elapsed);
                gl.uniform1f(u.density, state.density);
                gl.uniform1f(u.knotMode, state.knot.mode);
                gl.uniform1f(u.seed, state.seedNorm);
                gl.uniform2f(u.res, canvas.width, canvas.height);
                gl.uniform3f(u.bg, ...t.bg);
                gl.uniform3f(u.a, ...t.a);
                gl.uniform3f(u.b, ...t.b);
                gl.uniform3f(u.knot, ...t.knot);
                gl.uniform3f(u.bar, ...t.bar);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
            }

            function draw2D(state, elapsed) {
                const w = canvas.width;
                const h = canvas.height;
                const th = currentTheme;

                ctx2d.clearRect(0, 0, w, h);
                ctx2d.fillStyle = th.bg;
                ctx2d.fillRect(0, 0, w, h);

                const glow = ctx2d.createRadialGradient(w * 0.5, h * 0.4, 20, w * 0.5, h * 0.5, w * 0.65);
                glow.addColorStop(0, rgba(th.a, 0.16));
                glow.addColorStop(1, rgba(th.bg, 0));
                ctx2d.fillStyle = glow;
                ctx2d.fillRect(0, 0, w, h);

                const padX = w * 0.15;
                const barY = h * 0.14;
                ctx2d.strokeStyle = th.bar;
                ctx2d.lineWidth = Math.max(4, w * 0.008);
                ctx2d.lineCap = "round";
                ctx2d.beginPath();
                ctx2d.moveTo(padX, barY);
                ctx2d.lineTo(w - padX, barY);
                ctx2d.stroke();

                const strands = Math.min(state.strands, 28);
                const span = (w - padX * 2.4) / Math.max(strands - 1, 1);

                for (let i = 0; i < strands; i += 1) {
                    const baseX = padX * 1.2 + i * span;
                    ctx2d.strokeStyle = i % 2 === 0 ? rgba(th.a, 0.85) : rgba(th.b, 0.75);
                    ctx2d.lineWidth = Math.max(1.5, w * 0.003);
                    ctx2d.beginPath();
                    ctx2d.moveTo(baseX, barY);

                    for (let s = 1; s <= state.density; s += 1) {
                        const t = s / state.density;
                        const y = barY + t * (h * 0.72);
                        let dx;
                        if (state.knot.mode === 1) {
                            dx = Math.sin(t * Math.PI * 6 + elapsed + state.seedNorm * 8) * span * 0.75;
                        } else if (state.knot.mode === 2) {
                            dx = (s % 2 === 0 ? 1 : -1) * span * 0.35 * (1 - t * 0.3);
                        } else {
                            dx = Math.sin(t * Math.PI * 4 + i + state.seedNorm * 6 + elapsed) * span * 0.45;
                        }
                        ctx2d.lineTo(baseX + dx, y);
                    }
                    ctx2d.stroke();
                }
            }

            function drawFrame(now) {
                if (!canvas || mode === "none" || !currentTheme) return;
                resizeCanvas();
                const elapsed = prefersReducedMotion ? 0 : (now - startTime) / 1000;
                try {
                    if (mode === "webgpu") drawWebGPU(currentState, elapsed);
                    else if (mode === "webgl2") drawWebGL(currentState, elapsed);
                    else if (mode === "2d") draw2D(currentState, elapsed);
                } catch (error) {
                    console.warn("[SG@Art] Erreur de rendu, bascule sur le repli.", error);
                    degrade();
                }
            }

            /* --- Boucle d'animation sobre (30 i/s max, pause hors visibilité) --- */
            function shouldAnimate() {
                const studio = byId(APP.studioId);
                const studioActive = studio ? studio.classList.contains("active") : false;
                return !prefersReducedMotion && !document.hidden && isCanvasVisible && studioActive && mode !== "none";
            }

            function loop(now) {
                rafId = null;
                if (!shouldAnimate()) return;
                if (now - lastFrame >= frameInterval) {
                    lastFrame = now;
                    drawFrame(now);
                }
                if (shouldAnimate() && rafId === null) rafId = requestAnimationFrame(loop);
            }

            function stopLoop() {
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }

            function syncAnimationState() {
                if (shouldAnimate()) {
                    if (rafId === null) rafId = requestAnimationFrame(loop);
                } else {
                    stopLoop();
                }
            }

            function requestRender() {
                if (renderPending) return;
                renderPending = true;
                requestAnimationFrame((now) => {
                    renderPending = false;
                    drawFrame(now);
                });
            }

            async function boot() {
                if (!canvas) return;
                setGpuStatus("initialisation…");
                if (!(await initWebGPU())) {
                    freshCanvas();
                    if (!initWebGL2()) {
                        freshCanvas();
                        init2D();
                    }
                }
                observeCanvas();
                requestRender();
                syncAnimationState();
            }

            document.addEventListener("visibilitychange", syncAnimationState);

            return { boot, requestRender, syncAnimationState };
        })();

        /* ------------------------------------------------------------------
           4. NAVIGATION, ACCESSIBILITÉ & HISTORIQUE URL
           ------------------------------------------------------------------ */
        const navLinks = Array.from(document.querySelectorAll(".nav-list a"));
        const sections = Array.from(document.querySelectorAll(".section"));
        const sectionIds = new Set(sections.map((s) => s.id));

        function activateSection(id, { updateHash = true, focus = false, scroll = true } = {}) {
            const targetId = sectionIds.has(id) ? id : APP.homeId;

            sections.forEach((sec) => sec.classList.toggle("active", sec.id === targetId));

            navLinks.forEach((link) => {
                const isCurrent = link.getAttribute("href") === `#${targetId}`;
                link.parentElement?.classList.toggle("active", isCurrent);
                if (isCurrent) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });

            if (updateHash && window.location.hash !== `#${targetId}`) {
                history.replaceState(null, "", `#${targetId}`);
            }

            if (scroll) {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
            }

            if (focus) {
                const target = byId(targetId);
                if (target) {
                    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
                    target.focus({ preventScroll: true });
                }
            }

            renderer.syncAnimationState();
        }

        document.addEventListener("click", (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;
            const targetId = link.getAttribute("href").slice(1);
            if (sectionIds.has(targetId)) {
                e.preventDefault();
                activateSection(targetId, { focus: true });
            }
        });

        navLinks.forEach((link, idx) => {
            link.addEventListener("keydown", (e) => {
                const last = navLinks.length - 1;
                let next = null;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") next = idx === last ? 0 : idx + 1;
                else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = idx === 0 ? last : idx - 1;
                else if (e.key === "Home") next = 0;
                else if (e.key === "End") next = last;
                if (next !== null) {
                    e.preventDefault();
                    navLinks[next].focus();
                }
            });
        });

        window.addEventListener("hashchange", () => {
            const hashId = window.location.hash.slice(1);
            if (sectionIds.has(hashId)) activateSection(hashId, { updateHash: false });
        });

        /* ------------------------------------------------------------------
           5. EXPORTS SVG & JSON, TEST WEBXR
           ------------------------------------------------------------------ */
        function downloadBlob(filename, content, mimeType) {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = filename;
            link.rel = "noopener";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function buildPatternSVG(state) {
            const th = currentTheme;
            const width = 600;
            const height = 450;
            const padX = 70;
            const barY = 55;
            const span = (width - padX * 2) / Math.max(state.strands - 1, 1);
            const paths = [];

            for (let i = 0; i < state.strands; i += 1) {
                const x0 = padX + i * span;
                let d = `M ${x0.toFixed(1)} ${barY}`;
                for (let s = 1; s <= state.density; s += 1) {
                    const t = s / state.density;
                    const y = barY + t * 330;
                    const offset = state.knot.mode === 2
                        ? (s % 2 === 0 ? 1 : -1) * span * 0.35
                        : Math.sin(t * Math.PI * 5 + i + state.seedNorm * 6) * span * 0.45;
                    d += ` L ${(x0 + offset).toFixed(1)} ${y.toFixed(1)}`;
                }
                const stroke = i % 2 === 0 ? th.a : th.b;
                paths.push(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>`);
            }

            const captionColor = isLight(th.bg) ? "#3b2a5c" : "#d8d2ea";
            const caption = `${APP.name} v${APP.version} • Graine : ${state.seed} • ${state.knot.label} • ${state.strands} brins (~${state.meters} m, indicatif)`;

            return [
                `<?xml version="1.0" encoding="UTF-8"?>`,
                `<svg xmlns="${APP.svgNamespace}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">`,
                `<title>${escapeXml(`${APP.name} — motif ${state.seed}`)}</title>`,
                `<rect width="100%" height="100%" fill="${th.bg}"/>`,
                `<line x1="${padX - 20}" y1="${barY}" x2="${width - padX + 20}" y2="${barY}" stroke="${th.bar}" stroke-width="6" stroke-linecap="round"/>`,
                ...paths,
                `<text x="24" y="${height - 18}" fill="${captionColor}" font-family="system-ui, sans-serif" font-size="13">${escapeXml(caption)}</text>`,
                `</svg>`
            ].join("\n");
        }

        function buildPatternJSON(state) {
            return JSON.stringify({
                platform: APP.name,
                version: APP.version,
                schemaVersion: 1,
                generatedAt: new Date().toISOString(),
                theme: currentThemeKey,
                pattern: {
                    seed: state.seed,
                    knotType: state.knotKey,
                    knotLabel: state.knot.label,
                    densityRows: state.density,
                    estimatedStrands: state.strands,
                    estimatedLengthMeters: state.meters,
                    estimateIsIndicative: true
                }
            }, null, 2);
        }

        async function checkWebXR(presetKey) {
            if (presetKey) applyPreset(presetKey);
            activateSection(APP.studioId);

            if ("xr" in navigator && window.isSecureContext) {
                try {
                    if (await navigator.xr.isSessionSupported("immersive-vr")) {
                        setGpuStatus("WebXR déclaré disponible (session immersive non implémentée)");
                        return;
                    }
                } catch {
                    /* repli silencieux */
                }
            }
            setGpuStatus("WebXR indisponible — aperçu standard");
        }

        document.addEventListener("click", (e) => {
            const exportBtn = e.target.closest("[data-export]");
            if (exportBtn) {
                const item = exportBtn.getAttribute("data-item");
                if (item) applyPreset(item);
                const state = currentState;
                const format = exportBtn.getAttribute("data-export");

                if (format === "svg") {
                    downloadBlob(`sg-art-${state.seed}.svg`, buildPatternSVG(state), "image/svg+xml;charset=utf-8");
                } else if (format === "json") {
                    downloadBlob(`sg-art-${state.seed}.json`, buildPatternJSON(state), "application/json;charset=utf-8");
                }
                return;
            }

            const actionBtn = e.target.closest("[data-action]");
            if (actionBtn) {
                const action = actionBtn.getAttribute("data-action");
                if (action === "webxr" || action === "view-xr") {
                    checkWebXR(actionBtn.getAttribute("data-item"));
                }
            }
        });

        /* ------------------------------------------------------------------
           6. FORMULAIRE DE CONTACT (client mail de l'appareil)
           ------------------------------------------------------------------ */
        const contactForm = byId("contact-form");
        const formFeedback = byId("form-feedback");
        if (formFeedback && !formFeedback.hasAttribute("role")) formFeedback.setAttribute("role", "status");
        let lastSubmit = 0;

        const cleanLine = (value, max) =>
            String(value ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

        if (contactForm) {
            contactForm.addEventListener("submit", (e) => {
                e.preventDefault();

                const trap = byId("website-trap");
                if (trap && trap.value.trim() !== "") return;

                const now = Date.now();
                if (now - lastSubmit < 3000) return;
                lastSubmit = now;

                const name = cleanLine(byId("contact-name")?.value, LIMITS.nameLength);
                const email = cleanLine(byId("contact-email")?.value, LIMITS.emailLength);
                const message = String(byId("contact-message")?.value ?? "")
                    .replace(/\r\n?/g, "\n").trim().slice(0, LIMITS.messageMax);
                const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

                if (!name || !emailValid || message.length < LIMITS.messageMin) {
                    if (formFeedback) {
                        formFeedback.textContent =
                            `Merci de renseigner un nom, un e-mail valide et un message (${LIMITS.messageMin} caractères min.).`;
                    }
                    return;
                }

                const subject = encodeURIComponent(`Contact ${APP.name} — ${name}`);
                const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
                window.location.href = `mailto:${APP.contactEmail}?subject=${subject}&body=${body}`;

                if (formFeedback) {
                    formFeedback.textContent =
                        "Votre messagerie va s'ouvrir avec le message pré-rempli. Aucun envoi n'est effectué par ce site.";
                }
                contactForm.reset();
            });
        }

        /* ------------------------------------------------------------------
           INITIALISATION
           ------------------------------------------------------------------ */
        initThemeSelect();
        applyTheme(resolveInitialTheme(), { persist: false });
        updatePatternUI();

        const initialHash = window.location.hash.slice(1);
        activateSection(sectionIds.has(initialHash) ? initialHash : APP.homeId, {
            updateHash: false,
            scroll: false
        });
        renderer.boot();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
