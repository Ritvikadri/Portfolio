import { useEffect, useRef } from "react";
import { parseHighlights } from "../components/highlight.js";
import { PROFILE } from "../content/profile.js";

// The paragraph is written in src/content/profile.js ("about"). **Double-star** words become highlighted.
// PARTS ends up as [[text, isHighlighted], ...]
const PARTS = parseHighlights(PROFILE.about);

/**
 * Static ABOUT label + a paragraph whose words light up one by one as you scroll
 * through the pinned section. The word being lit glows as the wave passes.
 */
export default function AboutCopy() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const sec = el.closest("#about");
    const words = Array.from(el.querySelectorAll(".ab-w"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !sec) {
      words.forEach(w => { w.style.setProperty("--k", "1"); w.style.setProperty("--g", "0"); });
      return undefined;
    }
    let raf = 0, lastP = -1;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const total = r.height - innerHeight;
      let p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      if (innerWidth <= 900) { // stacked layout isn't pinned: follow the paragraph itself
        const t = el.querySelector(".ab-text").getBoundingClientRect();
        p = Math.min(1, Math.max(0, (innerHeight * 0.9 - t.top) / (innerHeight * 0.55)));
      }
      if (Math.abs(p - lastP) < 0.0005) return;
      lastP = p;
      const ap = Math.min(1, p / 0.85), n = words.length;
      words.forEach((w, i) => {
        const t = ap * (n + 5) - i;
        w.style.setProperty("--k", Math.min(1, Math.max(0, t)).toFixed(3));
        w.style.setProperty("--g", Math.max(0, 1 - Math.abs(t - 0.5) / 2.5).toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div ref={root} className="ab">
      <h2 className="ab-title">ABOUT</h2>
      <p className="ab-text">
        {PARTS.map(([t, hl], i) => t.split(/(\s+)/).map((tok, j) => {
          if (!tok) return null;
          if (/^\s+$/.test(tok)) return " ";
          return <span key={i + "-" + j} className={"ab-w" + (hl ? " ab-hl" : "")}>{tok}</span>;
        }))}
      </p>
    </div>
  );
}
