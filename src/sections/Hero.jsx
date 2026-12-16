import { Fragment, useEffect, useState } from "react";
import BorderGlow from "../components/BorderGlow.jsx";
import GlassButton from "../components/GlassButton.jsx";
import GradientText from "../components/GradientText.jsx";
import useLight from "../components/useLight.js";
import { parseHighlights } from "../components/highlight.js";
import { PROFILE } from "../content/profile.js"; // <- all the text on this screen comes from here

function Count({ to, suffix }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return undefined; }
    let raf = 0, t0 = 0, started = false;
    const run = now => { if (!t0) t0 = now; const k = Math.min(1, (now - t0) / 1300); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(run); };
    const start = () => { if (started) return; started = true; raf = requestAnimationFrame(run); };
    if (document.body.classList.contains("ready")) start();
    else { const mo = new MutationObserver(() => { if (document.body.classList.contains("ready")) { mo.disconnect(); start(); } }); mo.observe(document.body, { attributes: true, attributeFilter: ["class"] }); return () => { mo.disconnect(); cancelAnimationFrame(raf); }; }
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{v}{suffix}</>;
}

/** The first screen. Every piece of text comes from src/content/profile.js - edit it there, not here. */
export default function Hero() {
  const light = useLight();
  const { welcome, motto, name, handle, role, tagline, heroButtons, stats } = PROFILE;
  let colourNo = 0; // gives each **highlighted** tagline word its own colour (c1, c2, c3, then repeats)
  return (
    <div className="hx">
      <p className="hx-welcome mono"><i>✦</i><span>{welcome}</span><i>✦</i></p>
      <div className="hx-kick"><s /><span>{motto.map((w, i) => <Fragment key={w}>{i > 0 && <>{" "}<b>•</b>{" "}</>}{w}</Fragment>)}</span><s /></div>
      <h1 className="hx-name">
        <GradientText colors={light ? ["#0b1a33", "#1747a8", "#2468df", "#0b1a33", "#5b3fd0"] : ["#ffffff", "#c4e6ff", "#6a97ff", "#ffffff", "#b79cff"]} animationSpeed={7} variant="flow" scale={2} glow={light ? 0.18 : 0.5} followPointer>{name}</GradientText>
      </h1>
      <div className="hx-handle"><s /><span>{handle}</span><s /></div>
      <p className="hx-role">{role}</p>
      <p className="hx-tag">{parseHighlights(tagline).map(([t, hl], i) => hl ? <b key={i} className={"c" + (colourNo++ % 3 + 1)}>{t}</b> : t)}</p>
      <div className="hx-cta">
        <GlassButton variant="primary" size="lg" mono={false} radius={22} href={heroButtons.primary.href}>{heroButtons.primary.label}</GlassButton>
        <GlassButton variant="ghost" size="lg" mono={false} radius={22} href={heroButtons.secondary.href}>{heroButtons.secondary.label}</GlassButton>
      </div>
      <div className="hx-stats">
        <BorderGlow animated backgroundColor={light ? "#ffffff" : "#02060f"} borderRadius={24} glowRadius={30} glowIntensity={1.2} coneSpread={30} edgeSensitivity={20}
          glowColor="215 100 66" colors={["#2f6bff", "#62c9ff", "#7a4dff"]} fillOpacity={0.4}>
          <div className="hx-stat-row" style={{ gridTemplateColumns: `repeat(${stats.length},1fr)` }}>
            {stats.map(s => <div key={s.label} className="hx-stat"><b><Count to={s.value} suffix={s.suffix || ""} /></b><span>{s.label}</span></div>)}
          </div>
        </BorderGlow>
      </div>
    </div>
  );
}
