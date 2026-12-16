import { useEffect, useRef, useState } from "react";
import CircularCarousel from "../components/CircularCarousel.jsx";
import useLight from "../components/useLight.js";
import BorderGlow from "../components/BorderGlow.jsx";
import GlassButton from "../components/GlassButton.jsx";
import Breakdown from "./Breakdown.jsx";
import { PROJECTS } from "../content/projects.js"; // <- add / remove projects in that file

const base = import.meta.env.BASE_URL;
// The ring holds each project 3 times so it looks full and wide (that is why you see every project 3x while spinning).
// Screenshots are read from /public/projects/<poster file name>
const ITEMS = [...PROJECTS, ...PROJECTS, ...PROJECTS].map(p => ({ src: base + "projects/" + p.poster, alt: `${p.title}: ${p.subtitle}`, title: p.title, subtitle: p.category }));
const cardWidth = () => Math.round(Math.min(400, Math.max(230, innerWidth * 0.64)));

/** Projects: the real ReactBits CircularCarousel. Click the front card (or the Breakdown button) for the case study. */
export default function ProjectsCarousel() {
  const light = useLight();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const [w, setW] = useState(cardWidth);
  const activeRef = useRef(0);
  useEffect(() => { const f = () => setW(cardWidth()); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  const p = PROJECTS[active];
  const stage = useRef(null);
  // the carousel already steps on the arrow keys, so the buttons send it the same key
  const step = key => stage.current?.querySelector(".circular-carousel")?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
  return (
    <div className="pjc">
      <h2 className="sec-title">PROJECTS</h2>
      <div className="pjc-stage" ref={stage}>
        <CircularCarousel
          items={ITEMS} preset="cylinder" intro="rise" cardWidth={w} aspectRatio={0.8} gap={46}
          autoplay="step" interval={4.2} direction="left" depthFade={1} innerShade={0} fadeColor={light ? "#edf4ff" : "#060a1a"}
          tilt={-3} perspective={2400} cornerRadius={22} parallax={0.4}
          onChange={i => { activeRef.current = i; setActive(i % PROJECTS.length); }}
          onItemClick={(item, i) => { if (i === activeRef.current) setOpen(i % PROJECTS.length); }}
        />
      </div>
      <div className="pjc-info" key={p.id}>
        <BorderGlow backgroundColor={light ? "#ffffff" : "#070c1c"} borderRadius={26} glowRadius={30} glowIntensity={1.2} coneSpread={30} edgeSensitivity={18}
          glowColor="205 100 70" colors={["#62c9ff", "#2f6bff", "#7a4dff"]} fillOpacity={0.5}>
          <div className="pjc-card">
            <div className="pjc-main">
              <span className={"pc-status " + p.status.kind}><i />{p.status.label}</span>
              <h3>{p.title}</h3>
              <p className="pjc-sub">{p.subtitle}</p>
            </div>
            <p className="pjc-desc">{p.description}</p>
            <div className="pjc-actions">
              {p.liveUrl
                ? <GlassButton variant="primary" href={p.liveUrl}>Launch ↗</GlassButton>
                : <GlassButton variant="ghost" disabled>Launch · soon</GlassButton>}
              <GlassButton variant="ghost" onClick={() => setOpen(active)}>Breakdown</GlassButton>
            </div>
          </div>
        </BorderGlow>
      </div>
      <div className="nav-arrows">
        <button type="button" aria-label="Previous project" onClick={() => step("ArrowLeft")}>←</button>
        <button type="button" aria-label="Next project" onClick={() => step("ArrowRight")}>→</button>
      </div>
      <p className="pjc-hint mono">DRAG TO SPIN · CLICK THE FRONT CARD FOR THE BREAKDOWN</p>
      {open !== null && <Breakdown project={PROJECTS[open]} onClose={() => setOpen(null)} />}
    </div>
  );
}
