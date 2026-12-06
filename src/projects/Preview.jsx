import { useEffect, useRef, useState } from "react";

const base = import.meta.env.BASE_URL;

function ScaledFrame({ src, title, interact }) {
  const box = useRef(null);
  const [m, setM] = useState({ s: 0.5, h: 600 });
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const upd = () => { const s = el.clientWidth / 1280 || 0.5; setM({ s, h: el.clientHeight / s }); };
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="pv-view">
      <iframe
        src={src} title={title} loading="lazy" referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        style={{ width: 1280, height: m.h, transform: `scale(${m.s})`, transformOrigin: "0 0", pointerEvents: interact ? "auto" : "none" }}
      />
    </div>
  );
}

function Panel({ p }) {
  return (
    <div className="pv-view pv-panel">
      <p className="pv-ptag">{p.category}</p>
      <h4>{p.title}</h4>
      <div className="pv-mods">{p.preview.modules.map((m, i) => <span key={m}><i>{String(i + 1).padStart(2, "0")}</i>{m}</span>)}</div>
    </div>
  );
}

function Body({ p, active, interact }) {
  const [bad, setBad] = useState(false);
  const pv = p.preview;
  if (pv.type === "iframe") return active ? <ScaledFrame src={pv.src} title={`${p.title} live preview`} interact={interact} /> : <div className="pv-view pv-wait">Loading preview…</div>;
  if (pv.type === "image" && !bad) return <div className="pv-view"><img src={base + pv.src} alt={`${p.title} homepage`} onError={() => setBad(true)} draggable={false} /></div>;
  return <Panel p={{ ...p, preview: { ...pv, modules: pv.modules || [] } }} />;
}

export default function Preview({ project, active }) {
  const [layers, setLayers] = useState([{ p: project, out: false, k: 0 }]);
  const [interact, setInteract] = useState(false);
  useEffect(() => {
    setInteract(false);
    setLayers(ls => (ls[ls.length - 1].p.id === project.id ? ls : [...ls.map(l => ({ ...l, out: true })), { p: project, out: false, k: Date.now() }]));
    const t = setTimeout(() => setLayers(ls => ls.filter(l => !l.out)), 600);
    return () => clearTimeout(t);
  }, [project]);
  const cur = layers[layers.length - 1].p;
  const host = cur.live ? cur.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : cur.title.toLowerCase() + " · preview";
  return (
    <div className="pv-wrap">
      <div className="pv">
        {layers.map(l => (
          <div key={l.p.id + l.k} className={"pv-layer " + (l.out ? "out" : "in")}>
            <div className="pv-frame">
              <div className="pv-bar">
                <i /><i /><i />
                <span className="pv-url">{l.out ? l.p.title : host}</span>
                {!l.out && l.p.preview.type === "iframe" && (
                  <button type="button" className="pv-btn" aria-pressed={interact} onClick={() => setInteract(v => !v)}>{interact ? "Scroll gallery" : "Interact"}</button>
                )}
                {!l.out && l.p.live && <a className="pv-btn" href={l.p.live} target="_blank" rel="noopener">Open ↗</a>}
              </div>
              <Body p={l.p} active={active} interact={!l.out && interact} />
            </div>
          </div>
        ))}
      </div>
      <p className="pv-note mono">{cur.preview.type === "iframe" ? "LIVE PREVIEW · IF IT STAYS BLANK THE SITE BLOCKS EMBEDDING, USE OPEN ↗" : (cur.preview.note || "").toUpperCase()}</p>
    </div>
  );
}
