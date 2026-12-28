import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useLight from "../components/useLight.js";
import BorderGlow from "../components/BorderGlow.jsx";
import GlassButton from "../components/GlassButton.jsx";

const Check = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></svg>;
const Code = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>;
const Block = ({ title, children }) => <div className="bd-blk"><h3>{title}</h3>{children}</div>;

/** Case study dialog: overview, problem + solution, key highlights, tech stack, then Launch / Close. Empty fields are hidden. */
export default function Breakdown({ project: p, onClose }) {
  const light = useLight();
  const [closing, setClosing] = useState(false);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const close = () => { setClosing(true); setTimeout(() => onCloseRef.current(), 260); };
  // runs once per opening: the parent re-renders while the carousel autoplays
  useEffect(() => {
    const prevOverflow = document.body.style.overflow, prevFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = e => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const items = dialogRef.current.querySelectorAll("a[href], button:not([disabled])");
      const first = items[0], last = items[items.length - 1], at = document.activeElement;
      const outside = !dialogRef.current.contains(at);
      if (e.shiftKey && (at === first || outside)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (at === last || outside)) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; removeEventListener("keydown", onKey); prevFocus?.focus?.(); };
  }, []);
  return createPortal(
    <div ref={dialogRef} className={"bd" + (closing ? " out" : "")} role="dialog" aria-modal="true" aria-label={`${p.title} breakdown`} onClick={e => e.target === e.currentTarget && close()}>
      <div className="bd-wrap">
        <BorderGlow animated className="bd-glow" backgroundColor={light ? "#f7faff" : "#080e22"} borderRadius={28} glowRadius={30} glowIntensity={1.2} coneSpread={28} edgeSensitivity={14}
          glowColor="205 100 70" colors={["#62c9ff", "#2f6bff", "#7a4dff"]} fillOpacity={0.45}>
          <div className="bd-panel">
            <button ref={closeRef} type="button" className="bd-x" onClick={close} aria-label="Close breakdown">✕</button>
            <p className="bd-cat">{p.n} · {p.category}</p>
            <h2>{p.title}</h2>
            <p className="bd-sub">{p.subtitle}</p>
            <span className={"pc-status " + p.status.kind}><i />{p.status.label}</span>
            <p className="bd-desc">{p.description}</p>
            {(p.problem || p.solution) && (
              <div className="bd-two">
                {p.problem && <div className="bd-card"><h3>The problem</h3><p>{p.problem}</p></div>}
                {p.solution && <div className="bd-card"><h3>The solution</h3><p>{p.solution}</p></div>}
              </div>
            )}
            <Block title="Key highlights"><ul className="bd-hl">{p.highlights.map(h => <li key={h}><Check /><span>{h}</span></li>)}</ul></Block>
            <Block title="Tech stack"><div className="bd-tags">{p.tags.map(t => <span key={t}><Code />{t}</span>)}</div></Block>
            <hr className="bd-hr" />
            <div className="bd-actions">
              {p.liveUrl ? <GlassButton variant="primary" href={p.liveUrl}>Launch ↗</GlassButton> : <span className="bd-soon">Launch link coming soon.</span>}
              {p.githubUrl && <GlassButton variant="ghost" href={p.githubUrl}>GitHub ↗</GlassButton>}
              <GlassButton variant="ghost" onClick={close}>Close</GlassButton>
            </div>
          </div>
        </BorderGlow>
      </div>
    </div>,
    document.body
  );
}
