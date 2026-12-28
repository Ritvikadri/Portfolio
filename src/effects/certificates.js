// Certificates play on their own while on screen; drag, swipe and arrow buttons also work.
import { $, $$, reduceMotion as reduce } from "./utils.js";

export function initCertificates() {
  const sec = $("#certificates"), win = $("#certificates .cert-window"), bar = $("#certificate-progress");
  if (!sec || !win) return;
  const SPEED = 55, HOLD = 1800; // pixels per second, pause at each end (ms)
  let on = false, raf = 0, last = 0, pos = 0, waitUntil = 0, drag = null, moved = false;
  const max = () => win.scrollWidth - win.clientWidth;
  const paint = () => { if (bar) bar.style.width = (max() > 0 ? win.scrollLeft / max() * 100 : 0) + "%"; };
  const pause = ms => { waitUntil = performance.now() + ms; };
  function tick(now) {
    const dt = Math.min(100, now - last) / 1000; last = now;
    if (!drag && now >= waitUntil) {
      if (Math.abs(win.scrollLeft - pos) > 2) pos = win.scrollLeft; // moved by hand
      if (pos >= max() - 1) { pos = 0; win.scrollTo({ left: 0, behavior: "smooth" }); pause(HOLD + 900); }
      else { pos = Math.min(max(), pos + SPEED * dt); win.scrollLeft = pos; if (pos >= max() - 1) pause(HOLD); }
    }
    raf = on ? requestAnimationFrame(tick) : 0;
  }
  new IntersectionObserver(([e]) => {
    const show = e.intersectionRatio >= .35;
    if (show === on) return;
    on = show;
    if (on && !reduce) { pos = 0; win.scrollLeft = 0; pause(900); last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
  }, { threshold: [0, .35] }).observe(sec);
  win.addEventListener("scroll", paint, { passive: true });
  win.addEventListener("touchstart", () => pause(1e9), { passive: true });
  ["touchend", "touchcancel"].forEach(t => win.addEventListener(t, () => pause(2500), { passive: true }));
  win.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pause(2500); }, { passive: true });
  win.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) { drag = { x: e.clientX, left: win.scrollLeft }; moved = false; } });
  addEventListener("pointermove", e => { if (!drag) return; if (Math.abs(e.clientX - drag.x) > 5) moved = true; win.scrollLeft = drag.left - (e.clientX - drag.x); });
  addEventListener("pointerup", () => { if (drag) { drag = null; pause(2500); } });
  win.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  win.addEventListener("dragstart", e => e.preventDefault());
  win.addEventListener("focusin", () => pause(6000));
  $$("[data-cert]", sec).forEach(btn => btn.addEventListener("click", () => {
    const card = win.querySelector(".cert-card"); if (!card) return;
    const step = card.offsetWidth + 22, dir = +btn.dataset.cert, at = win.scrollLeft;
    let to = at + dir * step;
    if (dir > 0 && at >= max() - 2) to = 0; else if (dir < 0 && at <= 2) to = max(); // wrap around
    pause(4000); win.scrollTo({ left: to, behavior: reduce ? "auto" : "smooth" });
  }));
}
