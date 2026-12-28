// Inertia scrolling for mouse / trackpad users. Also drives the shared animation loop.
import { clamp, root, reduceMotion, finePointer } from "./utils.js";

// Scrollable layers on top of the page: the wheel must scroll them, not the page behind.
const OWN_SCROLL = ".bd, .sh-menu, textarea, select";

export function initSmoothScroll(onFrame) {
  const smooth = !reduceMotion && finePointer;
  let target = scrollY, current = scrollY, lastSet = scrollY, lastTime = performance.now();
  const maxScroll = () => root.scrollHeight - innerHeight;

  if (smooth) {
    root.classList.add("lenis");
    addEventListener("wheel", e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.body.classList.contains("loading") || e.target.closest?.(OWN_SCROLL)) return;
      e.preventDefault();
      target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 32 : 1), 0, maxScroll());
    }, { passive: false });

    addEventListener("click", e => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href").slice(1);
      const el = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !el) return;
      e.preventDefault();
      target = clamp(el ? el.getBoundingClientRect().top + scrollY : 0, 0, maxScroll());
    });
  }

  function frame(now) {
    const dt = Math.min(100, now - lastTime);
    lastTime = now;
    if (smooth) {
      if (Math.abs(scrollY - lastSet) > 2) target = current = scrollY; // scrolled by something else
      else if (Math.abs(target - current) > 0.2) {
        current += (target - current) * (1 - Math.exp(-dt / 110));
        scrollTo(0, current);
      }
      lastSet = scrollY;
    }
    onFrame(now, dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
