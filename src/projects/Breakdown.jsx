import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Preview from "./Preview.jsx";

const SOON = "Write-up coming soon.";

function Section({ n, title, children }) {
  return <div className="bd-sec"><span className="bd-n">{n}</span><h3>{title}</h3><div className="bd-c">{children}</div></div>;
}
const Text = ({ t }) => (t ? <p>{t}</p> : <p className="bd-soon">{SOON}</p>);
const List = ({ items }) => (items && items.length ? <ul className="bd-list">{items.map(i => <li key={i}>{i}</li>)}</ul> : <p className="bd-soon">{SOON}</p>);

export default function Breakdown({ project: p, onClose }) {
  const [closing, setClosing] = useState(false);
  const closeBtn = useRef(null);
  const close = () => { setClosing(true); setTimeout(onClose, 280); };
  useEffect(() => {
    const prevOverflow = document.body.style.overflow, prevFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtn.current && closeBtn.current.focus();
    const onKey = e => { if (e.key === "Escape") { setClosing(true); setTimeout(onClose, 280); } };
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; removeEventListener("keydown", onKey); prevFocus && prevFocus.focus && prevFocus.focus(); };
  }, [onClose]);
  const d = p.detail;
  return createPortal(
    <div className={"bd" + (closing ? " out" : "")} role="dialog" aria-modal="true" aria-label={`${p.title} breakdown`} onClick={e => e.target === e.currentTarget && close()}>
      <div className="bd-panel">
        <button ref={closeBtn} type="button" className="bd-x" onClick={close} aria-label="Close breakdown">✕ CLOSE</button>
        <div className="bd-head">
          <p className="bd-cat">{p.n} · {p.category}</p>
          <h2>{p.title}</h2>
          <p className="bd-sub">{p.sub}</p>
          <span className={"pc-status " + p.status.kind}><i />{p.status.label}</span>
        </div>
        <div className="bd-pv"><h3 className="bd-pvh">Live preview</h3><Preview project={p} active /></div>
        <div className="bd-grid">
          <Section n="01" title="Project overview"><Text t={p.desc} /></Section>
          <Section n="02" title="Problem statement"><Text t={d.problem} /></Section>
          <Section n="03" title="Solution"><Text t={d.solution} /></Section>
          <Section n="04" title="Key features"><List items={d.features} /></Section>
          <Section n="05" title="Technologies & tools"><div className="bd-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></Section>
          <Section n="06" title="Development process"><Text t={d.process} /></Section>
          <Section n="07" title="My contribution"><Text t={d.contribution} /></Section>
          <Section n="08" title="Challenges & learnings"><Text t={d.challenges} /></Section>
          <Section n="09" title="Live demo">{p.live ? <a className="bd-link" href={p.live} target="_blank" rel="noopener">{p.live.replace(/^https?:\/\//, "")} ↗</a> : <p className="bd-soon">No public demo yet.</p>}</Section>
          <Section n="10" title="GitHub repository">{p.github ? <a className="bd-link" href={p.github} target="_blank" rel="noopener">{p.github.replace(/^https?:\/\//, "")} ↗</a> : <p className="bd-soon">Repository link not added yet.</p>}</Section>
        </div>
      </div>
    </div>,
    document.body
  );
}
