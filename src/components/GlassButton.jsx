import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import SpecularButton from "./SpecularButton.jsx";
import useLight from "./useLight.js";

const VARIANTS = {
  primary: { tint: "#2f6bff", ta: 0.62, line: "#cfe6ff", base: "#4b6fb8", text: "#ffffff", idle: 0.55 },
  ghost: { tint: "#ffffff", ta: 0.05, line: "#8fd3ff", base: "#525252", text: "#eaf2ff", idle: 0.45 },
};
const LIGHT = {
  primary: { tint: "#1f5fe0", ta: 0.96, line: "#ffffff", base: "#1747a8", text: "#ffffff", idle: 0.55 },
  ghost: { tint: "#ffffff", ta: 0.8, line: "#2468df", base: "#9db4d8", text: "#0b1a33", idle: 0.6 },
};
const SIZES = { sm: ["10px 20px", 13], md: ["14px 28px", 15], lg: ["18px 38px", 17] };

/**
 * Glass button using the real ReactBits SpecularButton. The WebGL button is only created while the
 * button is on screen (a styled twin sits in its place otherwise) so the page never runs out of GPU contexts.
 */
export default function GlassButton({ children, onClick, href, variant = "ghost", size = "md", radius = 16, mono = true, className = "", style, disabled = false }) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // never swap a button that has keyboard focus: replacing the element would drop the focus
    const io = new IntersectionObserver(([e]) => { if (!el.contains(document.activeElement)) setLive(e.isIntersecting); }, { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const set = useLight() ? LIGHT : VARIANTS;
  const v = set[variant] || set.ghost, [pad, fs] = SIZES[size] || SIZES.md;
  const go = e => {
    if (disabled) return;
    if (onClick) { onClick(e); return; }
    if (!href) return;
    if (href.startsWith("#")) { const t = document.querySelector(href); if (t) t.scrollIntoView({ behavior: "smooth" }); }
    else if (/^(mailto|tel):/.test(href)) window.location.href = href;
    else window.open(href, "_blank", "noopener,noreferrer");
  };
  const st = mono
    ? { padding: pad, fontSize: fs, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", ...style }
    : { padding: pad, fontSize: fs + 2, fontFamily: "'Inter Tight',system-ui,sans-serif", fontWeight: 600, letterSpacing: ".005em", ...style };
  return (
    <span ref={ref} className={"gb gb-" + variant + " " + className} style={{ "--gb-r": radius + "px", "--gb-tint": v.tint, "--gb-ta": v.ta, opacity: disabled ? 0.45 : 1 }}>
      {live && !disabled ? (
        <SpecularButton size="sm" radius={radius} tint={v.tint} tintOpacity={v.ta} textColor={v.text} lineColor={v.line} baseColor={v.base}
          intensity={1.15} idleIntensity={v.idle} shineSize={12} shineFade={40} thickness={1.4} glow={1} proximity={260} onClick={go} style={st}>{children}</SpecularButton>
      ) : (
        <button type="button" className="gb-static" onClick={go} disabled={disabled} style={st}>{children}</button>
      )}
    </span>
  );
}

/** Mounts glass buttons into plain HTML: <div data-glass='[{"label":"..","href":"..","variant":"primary"}]'> */
export function mountGlassRows() {
  document.querySelectorAll("[data-glass]").forEach(el => {
    let items = [];
    try { items = JSON.parse(el.dataset.glass); } catch { return; }
    createRoot(el).render(
      <>{items.map(it => <GlassButton key={it.label} href={it.href} variant={it.variant || "ghost"} size={it.size || "md"}>{it.label}</GlassButton>)}</>
    );
  });
}
