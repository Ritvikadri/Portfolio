import { useEffect, useRef, useState } from "react";
import useLight from "../components/useLight.js";
import BorderGlow from "../components/BorderGlow.jsx";
import { OPEN_TO } from "../content/openTo.js"; // <- the card text lives here

// The glow colours you can choose with  color: "..."  in src/content/openTo.js
const GLOWS = {
  blue: { glow: "205 100 70", colors: ["#62c9ff", "#2f6bff", "#7a4dff"] },
  violet: { glow: "262 100 78", colors: ["#a78bfa", "#2f6bff", "#62c9ff"] },
  teal: { glow: "175 100 62", colors: ["#2dd4bf", "#62c9ff", "#2f6bff"] },
};
// Turn the simple list from openTo.js into cards (number is automatic: 01, 02, 03...)
const CARDS = OPEN_TO.map((c, i) => ({ n: String(i + 1).padStart(2, "0"), t: c.title, d: c.text, ...(GLOWS[c.color] || GLOWS.blue) }));

export default function OpenToCards() {
  const light = useLight();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={"ot" + (seen ? " seen" : "")} ref={ref}>
      {CARDS.map((c, i) => (
        <div key={c.n} className="ot-item" style={{ "--i": i }}>
          <BorderGlow animated={seen} backgroundColor={light ? "#ffffff" : "#070c1c"} borderRadius={26} glowRadius={36} glowIntensity={1.25} coneSpread={30} edgeSensitivity={14} glowColor={c.glow} colors={c.colors} fillOpacity={0.55}>
            <article className="ot-card">
              <span className="ot-n mono">{c.n}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <i className="ot-line" aria-hidden="true" />
            </article>
          </BorderGlow>
        </div>
      ))}
    </div>
  );
}
