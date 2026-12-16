import { useEffect, useState } from "react";
import { PROFILE } from "../content/profile.js"; // introWord + motto come from here

const WORD = PROFILE.introWord.split("");

/**
 * Opening sequence: Frame Border (a crisp glowing frame draws itself around the screen)
 * -> Signal Type (PORTFOLIO flickers on like a neon sign) -> the frame lets go and the home screen opens.
 * Recreated in the style of the ReactBits Pro "Frame Border" and "Signal Type" components.
 */
export default function Intro() {
  const [phase, setPhase] = useState(0); // 1 frame, 2 signal, 3 open
  const [done, setDone] = useState(false), [gone, setGone] = useState(false);
  const [size] = useState(() => ({ w: innerWidth, h: innerHeight }));
  const [delays] = useState(() => WORD.map(() => Math.round(Math.random() * 1100)));
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, T = [];
    const at = (fn, ms) => T.push(setTimeout(fn, reduce ? 0 : ms));
    at(() => setPhase(1), 150); at(() => setPhase(2), 1900); at(() => setPhase(3), 4300);
    const fin = () => { if (done) return; setDone(true); window.__introDone && window.__introDone(); T.push(setTimeout(() => setGone(true), 1100)); };
    T.push(setTimeout(fin, reduce ? 400 : 4900));
    addEventListener("click", fin); addEventListener("keydown", fin);
    return () => { T.forEach(clearTimeout); removeEventListener("click", fin); removeEventListener("keydown", fin); };
  }, []); // eslint-disable-line
  if (gone) return null;
  // The light starts at the top centre, one beam runs left, the other right, and they meet at the bottom centre.
  const { w, h } = size, m = 14, r = 22, cx = w / 2;
  const L = `M${cx} ${m} H${m + r} A${r} ${r} 0 0 0 ${m} ${m + r} V${h - m - r} A${r} ${r} 0 0 0 ${m + r} ${h - m} H${cx}`;
  const R = `M${cx} ${m} H${w - m - r} A${r} ${r} 0 0 1 ${w - m} ${m + r} V${h - m - r} A${r} ${r} 0 0 1 ${w - m - r} ${h - m} H${cx}`;
  return (
    <div className={"it" + (phase >= 1 ? " p1" : "") + (phase >= 2 ? " p2" : "") + (phase >= 3 ? " p3" : "") + (done ? " done" : "")} aria-hidden="true">
      <div className="it-glow" />
      <svg className="it-frame" viewBox={`0 0 ${size.w} ${size.h}`}>
        {[L, R].map((d, i) => (
          <g key={i}>
            <path className="it-line" d={d} pathLength="1" />
            <path className="it-head" d={d} pathLength="1" />
          </g>
        ))}
      </svg>
      <p className="it-word">
        {WORD.map((c, i) => <span key={i} className="it-l" style={{ "--d": delays[i] + "ms" }}>{c}</span>)}
      </p>
      <p className="it-sub mono">{PROFILE.motto.join(" · ")}</p>
    </div>
  );
}
