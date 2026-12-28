// Background embers, the sparkle trail and the star that replaces the mouse cursor.
import { $, clamp, root, reduceMotion, finePointer } from "./utils.js";

const rgb = c => c.join(",");
const ACCENT = rgb([40, 120, 255]), ACCENT_2 = rgb([98, 201, 255]);
const SPARK_COLOURS = [`rgb(${ACCENT})`, `rgb(${ACCENT_2})`, "#ffffff", "#c5b6ff", "#ffe58a"];

function drawSparkle(ctx, x, y, r, color, alpha, angle) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.globalAlpha = alpha;
  ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = r * 2.8;
  ctx.beginPath();
  ctx.moveTo(0, -r * 3.5); ctx.quadraticCurveTo(-r * .22, -r * .22, -r * 3.2, 0);
  ctx.quadraticCurveTo(-r * .22, r * .22, 0, r * 3.5);
  ctx.quadraticCurveTo(r * .22, r * .22, r * 3.2, 0);
  ctx.quadraticCurveTo(r * .22, -r * .22, 0, -r * 3.5);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha = alpha * .8; ctx.fillStyle = "#fff"; ctx.shadowBlur = r * 1.4;
  ctx.beginPath(); ctx.arc(0, 0, Math.max(.7, r * .24), 0, 6.283); ctx.fill();
  ctx.restore();
}

export function initParticles() {
  const embersCanvas = $(".embers"), embersCtx = embersCanvas.getContext("2d");
  const trailCanvas = $(".trail"), trailCtx = trailCanvas.getContext("2d");
  let W = 0, H = 0, embers = [];
  const sparks = [];
  const mouse = { x: innerWidth / 2, y: innerHeight / 3, seen: false };
  let trailX = mouse.x, trailY = mouse.y, prevX = mouse.x, prevY = mouse.y;
  let velocity = 0, lastScroll = scrollY, tick = 0, lastIdle = 0;

  function resize() {
    W = embersCanvas.width = trailCanvas.width = innerWidth;
    H = embersCanvas.height = trailCanvas.height = innerHeight;
    embers = Array.from({ length: Math.min(90, Math.floor(W * H / 15000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vy: .2 + Math.random() * .8, s: .6 + Math.random() * 2.2, ph: Math.random() * 6.28 }));
  }

  function spark(x, y, n, burst, vx = 0, vy = 0) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = burst ? 1.5 + Math.random() * 5 : .2 + Math.random() * 1.2;
      sparks.push({ x, y, vx: Math.cos(a) * v + vx * .15, vy: Math.sin(a) * v + vy * .15 - .3, life: 0, max: .55 + Math.random() * .65, s: 1.1 + Math.random() * 1.3, angle: Math.random() * 6.283, spin: (Math.random() - .5) * .035, c: SPARK_COLOURS[(Math.random() * SPARK_COLOURS.length) | 0] });
    }
    if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
  }

  if (finePointer) {
    addEventListener("mousemove", e => {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true;
      root.style.setProperty("--mx", mouse.x + "px"); root.style.setProperty("--my", mouse.y + "px");
    });
    root.addEventListener("mouseleave", () => { mouse.seen = false; });
  }
  addEventListener("click", e => { if (e.detail) spark(e.clientX, e.clientY, 22, true); });

  function frame(now, dt) {
    tick++;
    velocity += (scrollY - lastScroll - velocity) * .12;
    lastScroll = scrollY;
    root.style.setProperty("--vel", velocity.toFixed(2));

    const follow = 1 - Math.exp(-dt / 40);
    trailX += (mouse.x - trailX) * follow; trailY += (mouse.y - trailY) * follow;
    const moveX = mouse.x - prevX, moveY = mouse.y - prevY, speed = Math.hypot(moveX, moveY);
    prevX = mouse.x; prevY = mouse.y;
    if (finePointer && Math.random() < clamp(speed / 8)) spark(trailX, trailY, speed > 30 ? 3 : 1, false, moveX, moveY);
    if (mouse.seen && speed <= 1 && now - lastIdle > 130) { lastIdle = now; spark(mouse.x, mouse.y, 1, false); }

    embersCtx.clearRect(0, 0, W, H); embersCtx.globalCompositeOperation = "lighter";
    for (const p of embers) {
      if (!reduceMotion) { p.y -= p.vy + Math.abs(velocity) * .35; p.x += Math.sin(tick * .02 + p.ph) * .35; }
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) { p.x += dx / d * (140 - d) * .05; p.y += dy / d * (140 - d) * .05; }
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      const a = .35 + .35 * (reduceMotion ? 0 : Math.sin(tick * .06 + p.ph));
      embersCtx.fillStyle = `rgba(${ACCENT},${a * .22})`; embersCtx.beginPath(); embersCtx.arc(p.x, p.y, p.s * 3.2, 0, 6.283); embersCtx.fill();
      embersCtx.fillStyle = `rgba(${ACCENT_2},${a})`; embersCtx.beginPath(); embersCtx.arc(p.x, p.y, p.s * .8, 0, 6.283); embersCtx.fill();
    }

    trailCtx.clearRect(0, 0, W, H); trailCtx.globalCompositeOperation = "lighter";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]; p.life += 1 / 60;
      const k = p.life / p.max;
      if (k >= 1) { sparks.splice(i, 1); continue; }
      p.vx *= .975; p.vy = p.vy * .975 + .018; p.x += p.vx; p.y += p.vy; p.angle += p.spin;
      const twinkle = .78 + .22 * Math.sin(tick * .12 + p.angle * 3);
      drawSparkle(trailCtx, p.x, p.y, p.s * (.78 + .22 * twinkle), p.c, (1 - k) * .95 * twinkle, p.angle);
    }
    if (mouse.seen) { // drawn exactly at the pointer (the system cursor is hidden)
      const tw = reduceMotion ? 0 : Math.sin(now / 260);
      trailCtx.globalCompositeOperation = "source-over";
      drawSparkle(trailCtx, mouse.x, mouse.y, 3 + tw * .5, `rgb(${ACCENT})`, 1, tw * .25);
    }
  }

  return { resize, spark, frame };
}
