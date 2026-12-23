// Shared by every page: theme, bubble background, top banner, mobile menu.
// Load assets/schedule.js first.

// ---------- Theme handling ----------
const THEME_PALETTES = {
    light: {
        // Stronger presence on the pale background: defined rims, deeper amber core
        core: [255, 252, 240],
        mid: [201, 128, 12],
        rim: [166, 98, 8],
        alphaBase: 0.16,
        alphaSpread: 0.22,
        rimAlpha: 0.34,
        rMin: 1.6,
        rSpread: 5.4
    },
    dark: {
        core: [247, 239, 221],
        mid: [242, 167, 27],
        rim: [242, 167, 27],
        alphaBase: 0.06,
        alphaSpread: 0.13,
        rimAlpha: 0,
        rMin: 1,
        rSpread: 4.5
    }
};

function currentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.innerHTML = theme === 'dark' ? '&#9728;&#65039;' : '&#127769;';
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
}

function toggleTheme() {
    const theme = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('mz-theme', theme); } catch (_err) { /* storage blocked: choice lasts for this page only */ }
}

// Last choice wins, otherwise follow the visitor's OS preference
(function () {
    let saved = null;
    try { saved = localStorage.getItem('mz-theme'); } catch (_err) { /* storage blocked */ }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
})();

// ---------- Rising bubble background ----------
(function () {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = document.getElementById('brew');
    const ctx = canvas.getContext('2d');
    let w, h, bubbles;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * DPR;
        canvas.height = h * DPR;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function makeBubble(startAnywhere) {
        return {
            x: Math.random() * w,
            y: startAnywhere ? Math.random() * h : h + 8 + Math.random() * 60,
            // Size and alpha resolved per-frame from the active palette
            seedR: Math.random(),
            seedA: Math.random(),
            speed: 0.15 + Math.random() * 0.5,
            drift: (Math.random() - 0.5) * 0.25,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.004 + Math.random() * 0.01
        };
    }

    function init() {
        resize();
        const count = Math.min(80, Math.floor(w * h / 19000));
        bubbles = Array.from({ length: count }, () => makeBubble(true));
    }

    function rgba(c, a) {
        return 'rgba(' + c[0] + ', ' + c[1] + ', ' + c[2] + ', ' + a + ')';
    }

    let last = performance.now();

    function frame(now) {
        const dt = Math.min((now - last) / 16.67, 3);
        last = now;
        ctx.clearRect(0, 0, w, h);

        const pal = THEME_PALETTES[currentTheme()];

        for (let i = 0; i < bubbles.length; i++) {
            const b = bubbles[i];
            const r = pal.rMin + b.seedR * pal.rSpread;
            const alpha = pal.alphaBase + b.seedA * pal.alphaSpread;

            b.wobble += b.wobbleSpeed * dt;
            b.y -= (b.speed + r * 0.04) * dt;
            b.x += (b.drift + Math.sin(b.wobble) * 0.18) * dt;

            if (b.y < -r - 20) {
                bubbles[i] = makeBubble(false);
                continue;
            }

            const g = ctx.createRadialGradient(
                b.x - r * 0.3, b.y - r * 0.3, r * 0.1,
                b.x, b.y, r
            );
            g.addColorStop(0, rgba(pal.core, alpha * 1.2));
            g.addColorStop(0.55, rgba(pal.mid, alpha * 0.95));
            g.addColorStop(1, rgba(pal.mid, 0));
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
            ctx.fill();

            // Light mode: a thin amber rim so bubbles read against the pale background
            if (pal.rimAlpha > 0) {
                ctx.strokeStyle = rgba(pal.rim, pal.rimAlpha * (0.5 + b.seedA * 0.5));
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        requestAnimationFrame(frame);
    }

    window.addEventListener('resize', init);
    init();
    requestAnimationFrame(frame);
})();

// ---------- Next meeting in the top banner ----------
(function () {
    const now = new Date();
    const next = Meetings.next(now);
    const date = next.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    const urgency = Meetings.urgency(next.date, now);
    document.getElementById('topbarDate').textContent = urgency ? urgency + ' (' + date + ')' : date;
    document.getElementById('topbarLoc').textContent = next.known ? next.name : 'Location TBD';
})();

// ---------- Mobile menu ----------
function toggleMenu(btn) {
    const links = document.getElementById('navLinks');
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

// Close mobile menu after tapping a link
document.getElementById('navLinks').addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
        this.classList.remove('open');
        document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    }
});
