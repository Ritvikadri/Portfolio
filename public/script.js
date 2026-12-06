/* Portfolio – plain JavaScript. All content lives in index.html; this file only adds the show. */
"use strict";
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };

/* ---------- 1. text splitting ---------- */
function splitLetters(el, withWords) {
  const txt = el.textContent.trim(); el.setAttribute("aria-label", txt); el.textContent = "";
  const addLetters = (parent, str) => [...str].forEach(c => { const l = document.createElement("span"); l.className = "ltr"; l.setAttribute("aria-hidden", "true"); l.textContent = c; parent.appendChild(l); });
  if (!withWords) return addLetters(el, txt);
  txt.split(" ").forEach((w, i) => { const ws = document.createElement("span"); ws.className = "word"; ws.style.setProperty("--i", i); ws.setAttribute("aria-hidden", "true"); addLetters(ws, w); el.appendChild(ws); el.appendChild(document.createTextNode(" ")); });
}
$$("[data-split=letters]").forEach(el => splitLetters(el, true));
$$("[data-split=chars]").forEach(el => splitLetters(el, false));
$$("[data-repeat]").forEach(el => { el.textContent = el.textContent.repeat(+el.dataset.repeat); });
function splitWords(el) {   // keeps <em> highlights
  const out = [];
  const walk = (node, cls) => node.childNodes.forEach(n => {
    if (n.nodeType === 3) n.textContent.split(/\s+/).filter(Boolean).forEach(w => { const s = document.createElement("span"); s.className = "w" + (cls ? " " + cls : ""); s.textContent = w; out.push(s); });
    else if (n.nodeType === 1) walk(n, n.tagName === "EM" ? "hl" : cls);
  });
  walk(el, ""); el.textContent = ""; out.forEach(s => { el.appendChild(s); el.appendChild(document.createTextNode(" ")); });
  return out;
}
const aboutWords = $$("[data-words]").flatMap(splitWords);

/* ---------- 2. decode / scramble headings ---------- */
const GL = "█▓▒░#$%&*+?!<>/\\{}[]01";
function scramble(el) {
  const t = el.dataset.final || el.textContent; el.dataset.final = t; el.classList.add("sc");
  let f = 0; const total = Math.max(20, Math.round(t.length * 1.3));
  (function it() {
    f++; const k = f / total; let s = "";
    for (let i = 0; i < t.length; i++) s += (t[i] === " " || i < t.length * k) ? t[i] : GL[(Math.random() * GL.length) | 0];
    el.textContent = s; if (f < total) requestAnimationFrame(it); else el.textContent = t;
  })();
}

/* ---------- 3. intro hand-off (React <Intro/> calls this when finished) ---------- */
window.__introDone = () => { document.body.classList.remove("loading"); document.body.classList.add("ready"); };
setTimeout(window.__introDone, 9000); // safety net

/* ---------- 4. typewriter ---------- */
(function typer() {
  const el = $(".typer"); if (!el) return; const words = el.dataset.words.split("|"); let w = 0, c = 0, del = false;
  if (reduce) { el.textContent = words[0]; return; }
  (function tick() {
    const full = words[w]; c += del ? -1 : 1; el.textContent = full.slice(0, c);
    let d = del ? 35 : 80;
    if (!del && c === full.length) { del = true; d = 1400; } else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 350; }
    setTimeout(tick, d);
  })();
})();

/* ---------- 5. reveal / scramble / counters when scrolled into view ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
  if (el.hasAttribute("data-scramble")) scramble(el);
  if (el.hasAttribute("data-reveal")) el.classList.add("in");
  if (el.hasAttribute("data-count")) {
    const to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    (function n(t) { const k = clamp((t - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(n); })(t0);
  }
}), { threshold: .2 });
$$("[data-scramble],[data-reveal],[data-count]").forEach(n => io.observe(n));

/* ---------- 6. skill chips: random start positions ---------- */
const chips = $$(".chip");
chips.forEach((c, i) => {
  c.style.setProperty("--sx", Math.round(Math.sin(i * 12.9) * 700) + "px"); c.style.setProperty("--sy2", Math.round(Math.cos(i * 7.3) * 420) + "px");
  c.style.setProperty("--sr", Math.round(Math.sin(i * 3.1) * 160) + "deg"); c.style.setProperty("--d", ((i / chips.length) * .5).toFixed(2));
});

/* ---------- 7. smooth (inertia) scrolling ---------- */
const smooth = !reduce && fine;
let target = scrollY, cur0 = scrollY, lastSet = scrollY;
const maxS = () => root.scrollHeight - innerHeight;
if (smooth) {
  root.classList.add("lenis");
  addEventListener("wheel", e => {
    if (e.ctrlKey || document.body.classList.contains("loading") || (e.target.closest && e.target.closest("textarea,select"))) return;
    e.preventDefault(); target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 32 : 1), 0, maxS());
  }, { passive: false });
}
addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || !smooth) return;
  const id = a.getAttribute("href").slice(1), el = id === "top" ? null : document.getElementById(id); if (id !== "top" && !el) return;
  e.preventDefault(); target = clamp(el ? el.getBoundingClientRect().top + scrollY : 0, 0, maxS());
});

/* ---------- 8. canvases: embers, sparkle trail ---------- */
const emC = $(".embers"), ex = emC.getContext("2d"), trC = $(".trail"), tx2 = trC.getContext("2d");
let W, H, EM = [], SPK = [];
function sizeCanvases() {
  W = innerWidth; H = innerHeight; emC.width = W; emC.height = H; trC.width = W; trC.height = H;
  EM = Array.from({ length: Math.min(90, Math.floor(W * H / 15000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vy: .2 + Math.random() * .8, s: .6 + Math.random() * 2.2, ph: Math.random() * 6.28 }));
}
const COL = { a: [40, 120, 255], b: [98, 201, 255] };   // accent colours, they morph to crimson while the projects are on screen
let inWork = false;
const rgb = c => c.map(Math.round).join(",");
function spark(x, y, n, burst, vx = 0, vy = 0) {
  if (reduce) return;
  const PAL = [`rgb(${rgb(COL.a)})`, `rgb(${rgb(COL.b)})`, "#ffffff", "#c5b6ff", "#ffe58a"];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = burst ? 1.5 + Math.random() * 5 : .2 + Math.random() * 1.2;
    SPK.push({ x, y, vx: Math.cos(a) * v + vx * .15, vy: Math.sin(a) * v + vy * .15 - .3, life: 0, max: .55 + Math.random() * .65, s: 1.1 + Math.random() * 1.3, angle: Math.random() * 6.283, spin: (Math.random() - .5) * .035, c: PAL[(Math.random() * PAL.length) | 0] });
  }
  if (SPK.length > 260) SPK.splice(0, SPK.length - 260);
}

/* ---------- 9. master animation loop ---------- */
const name = $(".name"), letters = $$(".ltr"), badge = $(".badge");
const heroL = letters.filter(l => l.closest(".hero")), scatter = new Map(heroL.map((l, i) => [l, [Math.sin(i * 12.9) * 500, Math.cos(i * 7.3) * 320, Math.sin(i * 3.1) * 70]]));
let mpx = 0, mpy = 0;
let mx = innerWidth / 2, my = innerHeight / 3, cx = mx, cy = my, pmx = mx, pmy = my, vel = 0, lastY = scrollY, lastT = performance.now(), t = 0;
if (fine) {
  addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    root.style.setProperty("--mx", mx + "px"); root.style.setProperty("--my", my + "px");
    const el = e.target.closest ? e.target : null;
    const card = el && el.closest(".card"); if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--x", e.clientX - r.left + "px"); card.style.setProperty("--y", e.clientY - r.top + "px"); }
    const tl = el && el.closest(".tilt"); if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 10 + "deg"); tl.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 10 + "deg"); }
    $$(".mag").forEach(d => { const r = d.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); d.style.transform = Math.hypot(dx, dy) < 90 + r.width / 2 ? `translate(${dx * .22}px,${dy * .22}px)` : ""; });
  });
  addEventListener("mouseout", e => { const tl = e.target.closest && e.target.closest(".tilt"); if (tl) { tl.style.setProperty("--rx", "0deg"); tl.style.setProperty("--ry", "0deg"); } });
}
addEventListener("click", e => spark(e.clientX, e.clientY, 22, true));

function drawSparkle(ctx, x, y, size, color, alpha, angle) {
  const r = size;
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
function frame(now) {
  const dt = Math.min(100, now - lastT); lastT = now; t++;
  // inertia scroll
  if (smooth) { if (Math.abs(scrollY - lastSet) > 2) { target = cur0 = scrollY; } else if (Math.abs(target - cur0) > .2) { cur0 += (target - cur0) * (1 - Math.exp(-dt / 110)); scrollTo(0, cur0); } lastSet = scrollY; }
  const v = scrollY - lastY; lastY = scrollY; vel += (v - vel) * .12; root.style.setProperty("--vel", vel.toFixed(2));
  const kf = 1 - Math.exp(-dt / 40); cx += (mx - cx) * kf; cy += (my - cy) * kf;
  const mvx = mx - pmx, mvy = my - pmy; pmx = mx; pmy = my; const sp = Math.hypot(mvx, mvy);
  if (fine && Math.random() < Math.min(1, sp / 8)) spark(cx, cy, sp > 30 ? 3 : 1, false, mvx, mvy);
  // glitch split on the name follows mouse speed
  if (name) { root.style.setProperty("--gx", clamp(mvx * .35, -14, 14).toFixed(1)); root.style.setProperty("--gy", clamp(mvy * .2, -8, 8).toFixed(1)); }
  // palette morph (violet everywhere, crimson over the projects) + 3D camera
  const tA = inWork ? [20, 89, 199] : [40, 120, 255], tB = inWork ? [72, 184, 255] : [98, 201, 255], kc = 1 - Math.exp(-dt / 260);
  for (let i = 0; i < 3; i++) { COL.a[i] += (tA[i] - COL.a[i]) * kc; COL.b[i] += (tB[i] - COL.b[i]) * kc; }
  const ca = rgb(COL.a), cb = rgb(COL.b);
  mpx += ((mx / innerWidth - .5) * 2 - mpx) * .07; mpy += ((my / innerHeight - .5) * 2 - mpy) * .07;
  if (world) world.style.transform = `rotateX(${(-mpy * 3.5).toFixed(2)}deg) rotateY(${(mpx * 6).toFixed(2)}deg) translate3d(${(-camX).toFixed(1)}px,0,${camZ.toFixed(1)}px)`;
  // embers
  ex.clearRect(0, 0, W, H); ex.globalCompositeOperation = "lighter";
  for (const p of EM) {
    p.y -= p.vy + Math.abs(vel) * .35; p.x += Math.sin(t * .02 + p.ph) * .35;
    const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 140 && d > 0) { p.x += dx / d * (140 - d) * .05; p.y += dy / d * (140 - d) * .05; }
    if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
    const a = .35 + .35 * Math.sin(t * .06 + p.ph);
    ex.fillStyle = `rgba(${ca},${a * .22})`; ex.beginPath(); ex.arc(p.x, p.y, p.s * 3.2, 0, 6.283); ex.fill();
    ex.fillStyle = `rgba(${cb},${a})`; ex.beginPath(); ex.arc(p.x, p.y, p.s * .8, 0, 6.283); ex.fill();
  }
  ex.globalCompositeOperation = "source-over";
  // sparkle trail
  tx2.clearRect(0, 0, W, H); tx2.globalCompositeOperation = "lighter";
  for (let i = SPK.length - 1; i >= 0; i--) {
    const p = SPK[i]; p.life += 1 / 60; const k = p.life / p.max; if (k >= 1) { SPK.splice(i, 1); continue; }
    p.vx *= .975; p.vy = p.vy * .975 + .018; p.x += p.vx; p.y += p.vy; p.angle += p.spin;
    const twinkle = .78 + .22 * Math.sin(t * .12 + p.angle * 3);
    drawSparkle(tx2, p.x, p.y, p.s * (.78 + .22 * twinkle), p.c, (1 - k) * .95 * twinkle, p.angle);
  }
  tx2.globalAlpha = 1; tx2.shadowBlur = 0; tx2.globalCompositeOperation = "source-over";
  // letters: react to the mouse, hero letters also explode as you scroll
  const scat = clamp(scrollY / (innerHeight * .8));
  for (const l of letters) {
    const r = l.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
    const k = fine ? Math.max(0, 1 - Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)) / 190) : 0, o = scatter.get(l);
    l.style.transform = (o ? `translate(${o[0] * scat}px,${o[1] * scat}px) rotate(${o[2] * scat}deg) ` : "") + `translateY(${-k * 22}px) scale(${1 + k * .25})`;
    l.style.color = k > .02 ? `color-mix(in srgb,var(--red) ${Math.round(k * 100)}%,var(--ink))` : "";
    l.style.textShadow = k > .1 ? `0 0 ${Math.round(k * 40)}px var(--red)` : "";
  }
  requestAnimationFrame(frame);
}

/* ---------- 10. scroll-driven scenes ---------- */
const sections = $$("[data-sec]"), railSec = $(".rail-sec"), railPct = $(".rail-pct");
const work = $(".work"), world = $(".world"), T3 = $$(".t3d"), skills = $(".skills"), certificates = $(".certificates"), certTrack = $("#certificate-track"), certCount = $("#certificate-count"), certBar = $("#certificate-progress"), journey = $(".journey"), contact = $(".contact"), about = $(".about");
const certificateInput = $("#certificate-files");
if (certificateInput && certTrack) certificateInput.addEventListener("change", () => {
  const files = [...certificateInput.files].filter(file => file.type.startsWith("image/") || file.type === "application/pdf");
  if (!files.length) return;
  certTrack.innerHTML = "";
  files.forEach((file, index) => {
    const url = URL.createObjectURL(file), card = document.createElement("article"), title = document.createElement("h3"), open = document.createElement("a");
    card.className = "cert-card has-preview";
    const num = document.createElement("span"); num.className = "cert-index"; num.textContent = String(index + 1).padStart(2, "0"); card.appendChild(num);
    if (file.type.startsWith("image/")) { const img = document.createElement("img"); img.src = url; img.alt = "Preview of " + file.name; card.appendChild(img); }
    else { const preview = document.createElement("div"); preview.className = "cert-pdf"; preview.textContent = "PDF"; card.appendChild(preview); }
    title.textContent = file.name.replace(/\.[^.]+$/, ""); card.appendChild(title);
    const detail = document.createElement("p"); detail.textContent = file.type === "application/pdf" ? "PDF certificate" : "Image certificate"; card.appendChild(detail);
    open.className = "cert-open"; open.href = url; open.target = "_blank"; open.rel = "noopener"; open.textContent = file.type === "application/pdf" ? "Open certificate ↗" : "View image ↗"; card.appendChild(open); certTrack.appendChild(card);
  });
  certCount.textContent = files.length + (files.length === 1 ? " CERTIFICATE" : " CERTIFICATES");
  requestAnimationFrame(relayout);
});
const D3 = () => Math.min(1000, innerWidth * .8);
let camX = 0, camZ = 0, xs = [];
const dots = Array.from({ length: 46 }, () => {   // 3D dust the camera flies past
  const d = document.createElement("i"), s = 2 + Math.random() * 4;
  d.className = "dot3d"; d.style.width = d.style.height = s + "px"; d._x = (Math.random() - .5) * 1.3; d._y = (Math.random() - .5) * 1.1; d._z = Math.random();
  if (world) world.appendChild(d); return d;
});
function layout() {
  sizeCanvases();
  if (work && world) {
    const N = T3.length, D = D3(); work.style.height = innerHeight * (N + 1.6) + "px";
    xs = T3.map((el, i) => { const x = 0; el.style.setProperty("--x", x + "px"); el.style.setProperty("--z", -i * D + "px"); el.style.setProperty("--ry", "0deg"); return x; });
    dots.forEach(d => { d.style.transform = `translate3d(${d._x * innerWidth}px,${d._y * innerHeight}px,${400 - d._z * ((N - 1) * D + 700)}px)`; });
  }
}
function onScroll() {
  const h = root.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
  root.style.setProperty("--sy", scrollY); root.style.setProperty("--prog", p);
  document.body.classList.toggle("scrolled", scrollY > 40);
  railPct.textContent = String(Math.round(p * 100)).padStart(2, "0");
  let cur = sections[0]; sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .5) cur = s; }); railSec.textContent = cur.dataset.sec;
  if (badge) badge.style.transform = `rotate(${scrollY * .25}deg)`;
  if (about) { const ap = prog(about), n = aboutWords.length; aboutWords.forEach((w, i) => { const k = reduce ? 1 : clamp(ap * (n + 4) - i); w.style.opacity = .12 + .88 * k; w.style.textShadow = k > 0 && k < 1 ? "0 0 26px var(--red)" : ""; }); }
  if (work && world && xs.length) {
    const wp = prog(work), N = T3.length, D = D3(), travel = Math.max(1, N - 1), pos = wp * travel;
    camX = 0; camZ = pos * D;
    T3.forEach((el, k) => {
      const distance = pos - k, absDistance = Math.abs(distance), isTitle = el.classList.contains("t-title"), isOutro = el.classList.contains("t-outro");
      const visible = isTitle ? pos < .62 : isOutro ? pos > N - 1.62 : absDistance < .9;
      const o = visible ? (isTitle || isOutro ? 1 : clamp((.9 - absDistance) / .34)) : 0;
      const side = k % 2 ? -1 : 1;
      const enter = isTitle || isOutro ? 0 : side * Math.min(innerWidth * .72, 760) * Math.min(1, absDistance / .9);
      el.style.setProperty("--enter", enter.toFixed(1) + "px"); el.style.opacity = o.toFixed(3); el.style.pointerEvents = o > .65 ? "auto" : "none";
    });
    work.style.setProperty("--p3", wp); work.style.setProperty("--hp", wp); work.style.setProperty("--fy", (camZ * .4).toFixed(1));
    const r = work.getBoundingClientRect(), w = r.top < innerHeight * .5 && r.bottom > innerHeight * .5;
    if (w !== inWork) { inWork = w; root.classList.toggle("stage-crimson", w); }
  }
  if (skills) skills.style.setProperty("--p", prog(skills));
  if (certificates && certTrack) {
    const cp = prog(certificates), maxX = Math.max(0, certTrack.scrollWidth - certificates.querySelector(".cert-window").clientWidth);
    certTrack.style.transform = `translate3d(${-cp * maxX}px,0,0)`;
    certificates.style.setProperty("--cert-progress", cp); if (certBar) certBar.style.width = (cp * 100) + "%";
  }
  if (journey) { const r = journey.getBoundingClientRect(); journey.style.setProperty("--tp", clamp((innerHeight * .6 - r.top - innerHeight * .15) / (r.height * .78))); }
  if (contact) { const r = contact.getBoundingClientRect(); contact.style.setProperty("--cp", clamp(1 - Math.abs(r.top + r.height / 2 - innerHeight / 2) / innerHeight)); }
}
const relayout = () => { layout(); onScroll(); };
relayout(); if (document.fonts) document.fonts.ready.then(relayout);
addEventListener("load", relayout); addEventListener("resize", relayout); addEventListener("scroll", onScroll, { passive: true });
requestAnimationFrame(frame);

const themeToggle = $("#theme-toggle"), ropeCanvas = $("#theme-rope");
if (themeToggle && ropeCanvas) {
  const ropeCtx = ropeCanvas.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  ropeCanvas.width = 260 * dpr; ropeCanvas.height = 440 * dpr; ropeCtx.scale(dpr, dpr);
  let light = false; try { light = localStorage.getItem("portfolio-theme") === "light"; } catch {}
  const setTheme = isLight => {
    light = isLight; root.classList.toggle("light-theme", light);
    themeToggle.setAttribute("aria-pressed", String(light));
    themeToggle.setAttribute("aria-label", light ? "Drag the rope bulb down to switch to dark theme" : "Drag the rope bulb down to switch to light theme");
    try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch {}
  };
  setTheme(light);

  // Segmented Verlet rope, adapted from the supplied TextTone implementation.
  const N = 16, L = 8.5, AX = 130, AY = -6, REST = (N - 1) * L, THRESHOLD = 40, MAXD = REST * 2.1, BULB = 15;
  const pts = Array.from({ length: N }, (_, i) => ({ x: AX, y: AY + i * L, ox: AX, oy: AY + i * L }));
  let seg = L, dragging = false, armed = true, flash = 0, tick = 0;
  const ptr = { x: AX, y: REST }, mouse = { x: -999, y: -999, vx: 0, vy: 0 };
  const rel = e => { const r = ropeCanvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  themeToggle.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true; armed = true; themeToggle.setPointerCapture(e.pointerId); Object.assign(ptr, rel(e)); e.preventDefault();
  });
  themeToggle.addEventListener("pointermove", e => { if (dragging) Object.assign(ptr, rel(e)); });
  const release = () => { dragging = false; };
  themeToggle.addEventListener("pointerup", release); themeToggle.addEventListener("pointercancel", release);
  themeToggle.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTheme(!light); flash = 1; }
  });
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
}/* ---------- 11. extras ---------- */
$("#logo").addEventListener("click", () => {   // click the logo for a burst of chaos
  document.body.classList.add("rage"); spark(innerWidth * .08, 40, 40, true); setTimeout(() => document.body.classList.remove("rage"), 900);
});


























/* About section sits on pure black: hide the film grain while it is in view */
(function aboutBlack() {
  const s = $("#about"); if (!s) return;
  new IntersectionObserver(([e]) => document.body.classList.toggle("in-about", e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" }).observe(s);
})();
