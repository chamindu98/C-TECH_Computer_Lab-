(() => {
    const STORAGE_KEY = "ctech_snow_only_2026";
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 700;

    const style = document.createElement("style");
    style.id = "ctech-snow-style";
    style.textContent = `
        #ctech-snow-canvas {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 9985;
            display: none;
        }
        #ctech-snow-canvas.active {
            display: block;
        }
        .ctech-snow-toggle {
            position: fixed;
            bottom: 18px;
            right: 18px;
            z-index: 9995;
            padding: 9px 14px;
            border-radius: 999px;
            border: 1px solid rgba(66, 232, 255, 0.35);
            background: rgba(9, 17, 38, 0.9);
            color: #f0f9ff;
            font-family: inherit;
            font-size: 0.78rem;
            font-weight: 800;
            cursor: pointer;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
            transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .ctech-snow-toggle:hover {
            transform: translateY(-2px);
            border-color: #42e8ff;
        }
        @media print {
            #ctech-snow-canvas, .ctech-snow-toggle { display: none !important; }
        }
    `;
    document.head.appendChild(style);

    const canvas = document.createElement("canvas");
    canvas.id = "ctech-snow-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const snowCount = isSmallScreen ? 35 : 75;
    const flakes = Array.from({ length: snowCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.8,
        speedY: 0.6 + Math.random() * 1.4,
        drift: (Math.random() - 0.5) * 0.7,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.55
    }));

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = null;
    function drawSnow() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (const f of flakes) {
            f.phase += 0.015;
            f.y += f.speedY;
            f.x += f.drift + Math.sin(f.phase) * 0.35;

            if (f.y > window.innerHeight + 10) {
                f.y = -10;
                f.x = Math.random() * window.innerWidth;
            }
            if (f.x > window.innerWidth + 10) f.x = -10;
            if (f.x < -10) f.x = window.innerWidth + 10;

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(240, 249, 255, ${f.opacity})`;
            ctx.fill();
        }

        rafId = requestAnimationFrame(drawSnow);
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "ctech-snow-toggle";
    document.body.appendChild(toggleBtn);

    let enabled = localStorage.getItem(STORAGE_KEY);
    enabled = enabled === null ? !prefersReduced : enabled === "true";

    function applyState() {
        canvas.classList.toggle("active", enabled);
        toggleBtn.textContent = enabled ? "❄️ Snow: ON" : "❄️ Snow: OFF";
        localStorage.setItem(STORAGE_KEY, String(enabled));
        if (enabled && !rafId) {
            rafId = requestAnimationFrame(drawSnow);
        } else if (!enabled && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
    }

    toggleBtn.addEventListener("click", () => {
        enabled = !enabled;
        applyState();
    });

    applyState();
})();
