(() => {
    const STORAGE_KEY = "ctech_snow_enabled_2026";
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 700;

    // 1. Festive styles inject කිරීම
    const style = document.createElement("style");
    style.id = "ctech-christmas-style";
    style.textContent = `
        .ctech-xmas-banner {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
            padding: 9px 16px;
            margin: 12px auto 0;
            width: min(1150px, calc(100% - 28px));
            border-radius: 999px;
            border: 1px solid rgba(255, 215, 102, 0.38);
            background: linear-gradient(90deg, rgba(185, 28, 28, 0.24), rgba(15, 118, 110, 0.22), rgba(185, 28, 28, 0.24));
            color: #fff7ed;
            font-size: 0.84rem;
            font-weight: 700;
            box-shadow: 0 0 24px rgba(255, 215, 102, 0.14);
            position: relative;
            z-index: 5;
        }
        .ctech-xmas-banner .xmas-close {
            background: rgba(255, 255, 255, 0.12);
            border: none;
            color: #fff;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 13px;
            line-height: 1;
        }
        .ctech-xmas-frame {
            border-color: rgba(255, 215, 102, 0.4) !important;
            box-shadow: 0 25px 80px rgba(0, 0, 0, 0.45), 0 0 45px rgba(255, 78, 78, 0.12) !important;
        }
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
            border: 1px solid rgba(255, 215, 102, 0.48);
            background: rgba(9, 17, 38, 0.92);
            color: #fef3c7;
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
            #ctech-snow-canvas, .ctech-snow-toggle, .ctech-xmas-banner { display: none !important; }
        }
    `;
    document.head.appendChild(style);

    // 2. Main container එකට festive accent එක දීම
    const container = document.querySelector(".web-container, .admin-wrapper .admin-card, .dashboard-wrapper") || document.body;
    if (container !== document.body) {
        container.classList.add("ctech-xmas-frame");
    }

    // 3. Top festive strip
    if (document.querySelector(".web-container") && !document.getElementById("ctechXmasBanner")) {
        const banner = document.createElement("div");
        banner.id = "ctechXmasBanner";
        banner.className = "ctech-xmas-banner";
        banner.innerHTML = `
            <span>🎄 සුබ නත්තලක් &amp; සුබ 2027ක්! — C-TECH Smart ICT December Edition</span>
            <button type="button" class="xmas-close" title="සඟවන්න" aria-label="Close banner">&times;</button>
        `;
        banner.querySelector(".xmas-close").addEventListener("click", () => banner.remove());
        const webContainer = document.querySelector(".web-container");
        const navBar = webContainer.querySelector(".main-tab-bar");
        if (navBar) webContainer.insertBefore(banner, navBar);
    }

    // 4. Snow + Sparkles Canvas
    const canvas = document.createElement("canvas");
    canvas.id = "ctech-snow-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const snowCount = isSmallScreen ? 28 : 60;
    const sparkleCount = isSmallScreen ? 10 : 22;

    const flakes = Array.from({ length: snowCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.6,
        speedY: 0.6 + Math.random() * 1.35,
        drift: (Math.random() - 0.5) * 0.65,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.55
    }));

    const sparkles = Array.from({ length: sparkleCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 2.2 + Math.random() * 3.2,
        speedY: 0.25 + Math.random() * 0.55,
        drift: (Math.random() - 0.5) * 0.35,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.03 + Math.random() * 0.04,
        isGold: Math.random() > 0.42
    }));

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    function drawStar(x, y, radius, alpha, isGold) {
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        const color = isGold ? "#ffd766" : "#42e8ff";
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.lineWidth = 1.2;

        // 4-point sparkle cross
        ctx.beginPath();
        ctx.moveTo(-radius * 1.6, 0);
        ctx.lineTo(radius * 1.6, 0);
        ctx.moveTo(0, -radius * 1.6);
        ctx.lineTo(0, radius * 1.6);
        ctx.stroke();

        // Center glow dot
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    let rafId = null;
    function drawFrame() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Snowflakes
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

        // Gold & Cyan Sparkles
        for (const s of sparkles) {
            s.twinklePhase += s.twinkleSpeed;
            s.y += s.speedY;
            s.x += s.drift;

            if (s.y > window.innerHeight + 16) {
                s.y = -16;
                s.x = Math.random() * window.innerWidth;
            }
            if (s.x > window.innerWidth + 16) s.x = -16;
            if (s.x < -16) s.x = window.innerWidth + 16;

            const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.twinklePhase));
            drawStar(s.x, s.y, s.size, pulse, s.isGold);
        }

        rafId = requestAnimationFrame(drawFrame);
    }

    // 5. Toggle Button
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "ctech-snow-toggle";
    document.body.appendChild(toggleBtn);

    let enabled = localStorage.getItem(STORAGE_KEY);
    enabled = enabled === null ? !prefersReduced : enabled === "true";

    function applyState() {
        canvas.classList.toggle("active", enabled);
        toggleBtn.textContent = enabled ? "✨ Snow & Sparkles: ON" : "❄️ Snow: OFF";
        localStorage.setItem(STORAGE_KEY, String(enabled));
        if (enabled && !rafId) {
            rafId = requestAnimationFrame(drawFrame);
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