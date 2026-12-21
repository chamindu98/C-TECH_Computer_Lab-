
(() => {
    "use strict";

    const STORAGE_KEY = "ctech_christmas_2026";
    const STYLE_ID = "ctech-xmas-premium-style";

    // Prevent duplicate initialization
    if (document.getElementById(STYLE_ID)) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const mobile = window.innerWidth < 700;

    // ==========================================
    // 1. PREMIUM CHRISTMAS CSS
    // ==========================================

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
        .ctech-xmas-banner {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
            overflow: hidden;
            width: min(1150px, calc(100% - 28px));
            margin: 14px auto;
            padding: 13px 18px;
            border-radius: 18px;
            border: 1px solid rgba(255,215,102,.45);
            background:
                linear-gradient(110deg,
                rgba(125,20,35,.92),
                rgba(8,65,52,.94),
                rgba(125,20,35,.92));
            color: #fff8dc;
            font-weight: 800;
            font-size: .9rem;
            box-shadow:
                0 10px 35px rgba(0,0,0,.2),
                0 0 25px rgba(255,215,102,.12);
            z-index: 10;
            animation: ctechBannerIn 1s ease both;
        }

        .ctech-xmas-banner::before {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                110deg,
                transparent 20%,
                rgba(255,255,255,.13) 50%,
                transparent 80%);
            transform: translateX(-100%);
            animation: ctechShimmer 5s infinite;
            pointer-events: none;
        }

        .ctech-xmas-banner .xmas-close {
            position: relative;
            width: 27px;
            height: 27px;
            border: 1px solid rgba(255,255,255,.3);
            border-radius: 50%;
            background: rgba(255,255,255,.12);
            color: white;
            cursor: pointer;
            transition: .25s;
        }

        .ctech-xmas-banner .xmas-close:hover {
            background: #dc2626;
            transform: rotate(90deg);
        }

        .ctech-xmas-frame {
            border-color: rgba(255,215,102,.38) !important;
            box-shadow:
                0 20px 70px rgba(0,0,0,.25),
                0 0 35px rgba(255,215,102,.08) !important;
        }

        #ctech-snow-canvas {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9985;
            opacity: 0;
            transition: opacity 1s ease;
        }

        #ctech-snow-canvas.active {
            opacity: 1;
        }

        .ctech-snow-toggle {
            position: fixed;
            right: 20px;
            bottom: 20px;
            z-index: 9995;
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 12px 17px;
            border-radius: 50px;
            border: 1px solid rgba(255,215,102,.55);
            background: linear-gradient(
                135deg,
                rgba(10,25,42,.97),
                rgba(20,70,55,.97));
            color: #ffe9a8;
            font-family: inherit;
            font-size: 12px;
            font-weight: 800;
            cursor: pointer;
            backdrop-filter: blur(15px);
            box-shadow:
                0 8px 30px rgba(0,0,0,.3),
                0 0 20px rgba(255,215,102,.12);
            transition: transform .3s ease, box-shadow .3s ease;
        }

        .ctech-snow-toggle:hover {
            transform: translateY(-4px) scale(1.04);
            box-shadow: 0 12px 35px rgba(255,215,102,.2);
        }

        .ctech-snow-toggle .xmas-indicator {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #ef4444;
            box-shadow: 0 0 8px currentColor;
        }

        .ctech-snow-toggle.is-active .xmas-indicator {
            background: #4ade80;
            color: #4ade80;
        }

        @keyframes ctechBannerIn {
            from { opacity: 0; transform: translateY(-15px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes ctechShimmer {
            0% { transform: translateX(-100%); }
            45%,100% { transform: translateX(100%); }
        }

        @media (max-width: 600px) {
            .ctech-xmas-banner {
                border-radius: 14px;
                font-size: 11px;
                padding: 11px;
            }

            .ctech-snow-toggle {
                right: 12px;
                bottom: 12px;
                padding: 10px 13px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .ctech-xmas-banner,
            .ctech-xmas-banner::before {
                animation: none !important;
            }
            .ctech-xmas-toggle {
                transition: none !important;
            }
        }

        @media print {
            #ctech-snow-canvas,
            .ctech-snow-toggle,
            .ctech-xmas-banner {
                display: none !important;
            }
        }
    `;

    document.head.appendChild(style);

    // ==========================================
    // 2. FESTIVE CONTAINER
    // ==========================================

    const container = document.querySelector(
        ".web-container, .admin-wrapper .admin-card, .dashboard-wrapper"
    );

    if (container) {
        container.classList.add("ctech-xmas-frame");
    }

    // ==========================================
    // 3. CHRISTMAS MESSAGE
    // ==========================================

    const webContainer = document.querySelector(".web-container");

    if (webContainer && !document.getElementById("ctechXmasBanner")) {

        const banner = document.createElement("div");

        banner.id = "ctechXmasBanner";
        banner.className = "ctech-xmas-banner";

        banner.innerHTML = `
            <span>🎄</span>
            <span>
                ✨ සුබ නත්තලක් & සුබ 2027ක්!
                | C-TECH Christmas Edition
            </span>
            <span>🎁</span>
            <button class="xmas-close"
                type="button"
                aria-label="Close banner">×</button>
        `;

        banner.querySelector(".xmas-close").onclick = () => {
            banner.style.transition = ".35s ease";
            banner.style.opacity = "0";
            banner.style.transform = "translateY(-10px)";

            setTimeout(() => banner.remove(), 350);
        };

        const nav = webContainer.querySelector(".main-tab-bar");

        if (nav) {
            webContainer.insertBefore(banner, nav);
        } else {
            webContainer.prepend(banner);
        }
    }

    // ==========================================
    // 4. CANVAS CHRISTMAS PARTICLES
    // ==========================================

    const canvas = document.createElement("canvas");
    canvas.id = "ctech-snow-canvas";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d", { alpha: true });

    if (!ctx) {
        canvas.remove();
        return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const flakes = Array.from({
        length: reducedMotion ? 0 : mobile ? 30 : 85
    }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 3,
        speed: .45 + Math.random() * 1.2,
        wind: (Math.random() - .5) * .4,
        phase: Math.random() * 6.28,
        opacity: .3 + Math.random() * .6
    }));

    const stars = Array.from({
        length: reducedMotion ? 0 : mobile ? 9 : 24
    }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2 + Math.random() * 3,
        phase: Math.random() * 6.28,
        speed: .02 + Math.random() * .04,
        gold: Math.random() > .3
    }));

    // Floating Christmas light particles
    const lights = Array.from({
        length: reducedMotion ? 0 : mobile ? 5 : 12
    }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 2 + Math.random() * 3,
        phase: Math.random() * 6.28,
        color: ["#ffd166", "#ff5b65", "#52e0a0"][Math.floor(Math.random() * 3)]
    }));

    function drawStar(x, y, radius, alpha, color) {
        ctx.save();

        ctx.translate(x, y);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 1.3;

        ctx.beginPath();
        ctx.moveTo(-radius * 1.8, 0);
        ctx.lineTo(radius * 1.8, 0);
        ctx.moveTo(0, -radius * 1.8);
        ctx.lineTo(0, radius * 1.8);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, radius * .4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function drawLight(light, time) {
        const pulse = .4 + .6 * (
            .5 + .5 * Math.sin(time * .0015 + light.phase)
        );

        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = light.color;
        ctx.shadowColor = light.color;
        ctx.shadowBlur = 14;

        ctx.beginPath();
        ctx.arc(
            light.x,
            light.y,
            light.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
    }

    // ==========================================
    // 5. SMOOTH ANIMATION ENGINE
    // ==========================================

    let rafId = null;
    let lastTime = 0;

    function animate(time) {
        if (!enabled || document.hidden) {
            rafId = null;
            return;
        }

        // Frame-rate independent movement
        const delta = Math.min(
            (time - (lastTime || time)) / 16.67,
            2
        );

        lastTime = time;

        ctx.clearRect(0, 0, width, height);

        // Snowfall
        for (const f of flakes) {

            f.phase += .012 * delta;
            f.y += f.speed * delta;
            f.x += (
                f.wind + Math.sin(f.phase) * .35
            ) * delta;

            if (f.y > height + 8) {
                f.y = -8;
                f.x = Math.random() * width;
            }

            if (f.x > width + 8) f.x = -8;
            if (f.x < -8) f.x = width + 8;

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

            ctx.fillStyle =
                `rgba(245,250,255,${f.opacity})`;

            ctx.fill();
        }

        // Magical stars
        for (const s of stars) {

            s.phase += s.speed * delta;

            const alpha = .2 + (
                .8 * (.5 + .5 * Math.sin(s.phase))
            );

            drawStar(
                s.x,
                s.y,
                s.size,
                alpha,
                s.gold ? "#ffd766" : "#a5edff"
            );
        }

        // Christmas fairy lights
        for (const light of lights) {
            drawLight(light, time);
        }

        rafId = requestAnimationFrame(animate);
    }

    // ==========================================
    // 6. CHRISTMAS CONTROL BUTTON
    // ==========================================

    const toggleBtn = document.createElement("button");

    toggleBtn.type = "button";
    toggleBtn.className = "ctech-snow-toggle";

    toggleBtn.innerHTML = `
        <span class="xmas-indicator"></span>
        <span class="xmas-label"></span>
    `;

    toggleBtn.setAttribute("aria-label", "Toggle Christmas effects");

    document.body.appendChild(toggleBtn);

    let enabled;

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        enabled = saved === null ? !reducedMotion : saved === "true";
    } catch {
        enabled = !reducedMotion;
    }

    function applyState() {

        canvas.classList.toggle("active", enabled);
        toggleBtn.classList.toggle("is-active", enabled);

        toggleBtn.querySelector(".xmas-label").textContent =
            enabled ? "🎄 Christmas Magic ON" : "❄️ Effects OFF";

        toggleBtn.setAttribute("aria-pressed", String(enabled));

        try {
            localStorage.setItem(STORAGE_KEY, String(enabled));
        } catch {}

        if (enabled && !rafId) {
            lastTime = 0;
            rafId = requestAnimationFrame(animate);
        }

        if (!enabled && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
            ctx.clearRect(0, 0, width, height);
        }
    }

    toggleBtn.addEventListener("click", () => {
        enabled = !enabled;
        applyState();
    });

    // Pause when browser tab is hidden
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        } else if (enabled && !rafId) {
            lastTime = 0;
            rafId = requestAnimationFrame(animate);
        }
    });

    window.addEventListener("resize", resize, { passive: true });

    applyState();

})();
