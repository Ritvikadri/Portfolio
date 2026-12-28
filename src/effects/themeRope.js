// The hanging bulb: drag it down (or press Enter / Space) to switch light and dark.
import { $, clamp, root } from "./utils.js";

export function initThemeRope(spark) {
  const themeToggle = $("#theme-toggle"), ropeCanvas = $("#theme-rope");
  if (!themeToggle || !ropeCanvas) return;
  const ropeCtx = ropeCanvas.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  ropeCanvas.width = 260 * dpr; ropeCanvas.height = 440 * dpr; ropeCtx.scale(dpr, dpr);
  let light = false; try { light = localStorage.getItem("portfolio-theme") === "light"; } catch {}
  const setTheme = isLight => {
    light = isLight; root.classList.toggle("light-theme", light);
    themeToggle.setAttribute("aria-pressed", String(light));
    $('meta[name="theme-color"]')?.setAttribute("content", light ? "#edf4ff" : "#03040c"); // browser bar colour
    themeToggle.setAttribute("aria-label", light ? "Drag the rope bulb down to switch to dark theme" : "Drag the rope bulb down to switch to light theme");
    try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch {}
  };
  setTheme(light);
  // follow a change made in another tab
  addEventListener("storage", e => { if (e.key === "portfolio-theme") setTheme(e.newValue === "light"); });

  // Segmented Verlet rope, adapted from the supplied TextTone implementation.
  const N = 16, L = 8.5, AX = 130, AY = -6, REST = (N - 1) * L, THRESHOLD = 40, MAXD = REST * 2.1, BULB = 15;
  const pts = Array.from({ length: N }, (_, i) => ({ x: AX, y: AY + i * L, ox: AX, oy: AY + i * L }));
  let seg = L, dragging = false, armed = true, flash = 0, tick = 0;
  const ptr = { x: AX, y: REST }, mouse = { x: -999, y: -999, vx: 0, vy: 0 };
  const rel = e => { const r = ropeCanvas.getBoundingClientRect(); const k = 260 / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; };
  themeToggle.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true; armed = true; themeToggle.setPointerCapture(e.pointerId); Object.assign(ptr, rel(e)); e.preventDefault();
  });
  themeToggle.addEventListener("pointermove", e => { if (dragging) Object.assign(ptr, rel(e)); });
  const release = () => { dragging = false; };
  themeToggle.addEventListener("pointerup", release); themeToggle.addEventListener("pointercancel", release);
  // keyboard and screen readers: they "click" without a pointer (detail === 0)
  themeToggle.addEventListener("click", e => { if (!e.detail) { setTheme(!light); flash = 1; } });
  addEventListener("mousemove", e => {
    const p = rel(e); mouse.vx = clamp(p.x - mouse.x, -30, 30); mouse.vy = clamp(p.y - mouse.y, -30, 30); mouse.x = p.x; mouse.y = p.y;
  });

  function stepRope() {
    tick++;
    const last = pts[N - 1];
    for (let i = 1; i < N; i++) {
      const p = pts[i]; if (dragging && i === N - 1) continue;
      const vx = (p.x - p.ox) * .985, vy = (p.y - p.oy) * .985;
      p.ox = p.x; p.oy = p.y;
      p.x += vx + Math.sin(tick * .02 + i * .5) * .025;
      p.y += vy + .6;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 36 && !dragging) { const k = 1 - d / 36; p.x += mouse.vx * .3 * k; p.y += mouse.vy * .15 * k; }
    }
    mouse.vx *= .8; mouse.vy *= .8;
    if (dragging) {
      const dx = ptr.x - AX, dy = ptr.y - BULB - AY, d = Math.hypot(dx, dy) || 1, m = Math.min(d, MAXD), k = m / d;
      last.x = AX + dx * k; last.y = AY + dy * k; last.ox = last.x; last.oy = last.y;
      seg += (Math.max(L, m / (N - 1)) - seg) * .55;
      const pulled = m - REST;
      if (pulled > THRESHOLD && armed) {
        armed = false; flash = 1; setTheme(!light);
        const r = ropeCanvas.getBoundingClientRect(); spark(r.left + last.x, r.top + last.y + BULB, 24, true);
      }
      if (pulled < THRESHOLD * .4) armed = true;
    } else seg += (L - seg) * .16;
    for (let it = 0; it < 14; it++) for (let i = 0; i < N - 1; i++) {
      const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .001, diff = (d - seg) / d;
      const wa = i === 0 ? 0 : 1, wb = dragging && i + 1 === N - 1 ? 0 : 1, ws = wa + wb; if (!ws) continue;
      a.x += dx * diff * wa / ws; a.y += dy * diff * wa / ws; b.x -= dx * diff * wb / ws; b.y -= dy * diff * wb / ws;
    }
    pts[0].x = AX; pts[0].y = AY;
  }
  function drawRope() {
    const ctx = ropeCtx, p = pts[N - 1], q = pts[N - 2]; ctx.clearRect(0, 0, 260, 440);
    ctx.fillStyle = light ? "#536783" : "#aab7d5"; ctx.beginPath(); ctx.roundRect(AX - 12, -7, 24, 14, 5); ctx.fill();
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < N; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = light ? "#435775" : "#d9e2ff"; ctx.lineWidth = 4; ctx.setLineDash([]); ctx.stroke();
    ctx.strokeStyle = light ? "rgba(255,255,255,.55)" : "rgba(10,16,30,.45)"; ctx.setLineDash([2, 3.2]); ctx.lineDashOffset = -p.y * .5; ctx.stroke(); ctx.setLineDash([]);
    const ang = Math.atan2(p.x - q.x, p.y - q.y); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(-ang);
    const lit = light || flash > .05; ctx.fillStyle = light ? "#435775" : "#9aa7c7"; ctx.beginPath(); ctx.roundRect(-7, -3, 14, 11, 4); ctx.fill();
    ctx.shadowColor = lit ? "#ffe58a" : "#62c9ff"; ctx.shadowBlur = lit ? 18 : 12;
    const g = ctx.createRadialGradient(-4, BULB - 4, 1, 0, BULB, 18);
    if (lit) { g.addColorStop(0, "#fffbe0"); g.addColorStop(.5, "#ffe58a"); g.addColorStop(1, "#efa93e"); }
    else { g.addColorStop(0, "#8cbcff"); g.addColorStop(.55, "#347de8"); g.addColorStop(1, "#16366f"); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, BULB, 12, 0, 6.283); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = lit ? "rgba(255,255,255,.8)" : "rgba(255,255,255,.6)"; ctx.lineWidth = 1.7;
    if (lit) {
      ctx.beginPath(); ctx.arc(0, BULB, 3.3, 0, 6.283); ctx.stroke();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 5, BULB + Math.sin(a) * 5); ctx.lineTo(Math.cos(a) * 8, BULB + Math.sin(a) * 8); ctx.stroke(); }
    } else { ctx.font = "17px Segoe UI Symbol,serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.fillText("☾", 0, BULB); }
    ctx.restore(); flash *= .93;
    const len = Math.hypot(p.x - q.x, p.y - q.y) || 1;
    themeToggle.style.transform = `translate(${p.x + (p.x - q.x) / len * BULB - 21}px,${p.y + (p.y - q.y) / len * BULB - 21}px)`;
  }
  (function ropeFrame() { stepRope(); drawRope(); requestAnimationFrame(ropeFrame); })();
}
