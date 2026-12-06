import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS, GITHUB } from "./data.js";
import Breakdown from "./Breakdown.jsx";

const base = import.meta.env.BASE_URL;
const SLIDES = [...PROJECTS, { id: "more", more: true }]; // last slide = THERE'S MORE.
const M = SLIDES.length, STEP = 360 / M, S = 14, DW = 500, DH = 560, STEP_VH = 85;
const norm = x => ((x % 360) + 540) % 360 - 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fin = (v, d = 0) => (Number.isFinite(v) ? v : d);
const calc = (vw, vh) => {
  const fs = Math.max(0.5, Math.min(1, (vw * 0.86) / DW, (vh - 300) / DH));
  const W = Math.round(DW * fs), H = Math.round(DH * fs);
  return { fs, W, H, R: Math.round(M * (W + W * 0.3) / (2 * Math.PI)) };
};

const Check = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></svg>;
const Layers = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" /></svg>;

function Card({ p, hidden, onBreakdown }) {
  const ti = hidden ? -1 : 0;
  return (
    <div className="pc">
      <span className="pc-num" aria-hidden="true">{p.n}</span>
      <p className="pc-cat"><b>{p.n}</b> {p.category}</p>
      <span className={"pc-status " + p.status.kind}><i />{p.status.label}</span>
      <h3>{p.title}</h3>
      <p className="pc-sub">{p.sub}</p>
      <p className="pc-desc">{p.desc}</p>
      <ul className="pc-bul">{p.bullets.map(b => <li key={b}><Check /><span>{b}</span></li>)}</ul>
      <ul className="pc-tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="pc-btns">
        {p.live && <a className="pc-b fill" href={p.live} target="_blank" rel="noopener" tabIndex={ti}>LIVE DEMO ↗</a>}
        {p.github && <a className="pc-b ghost" href={p.github} target="_blank" rel="noopener" tabIndex={ti}>GITHUB ↗</a>}
        <button type="button" className="pc-b ghost" tabIndex={ti} onClick={onBreakdown}><Layers /> BREAKDOWN</button>
      </div>
    </div>
  );
}

function MoreCard({ hidden }) {
  return (
    <div className="pc pc-more" style={{ backgroundImage: `url(${base}more-bg.jpg)` }}>
      <h3>THERE'S MORE.</h3>
      <p className="pc-sub">Everything else I'm building.</p>
      <p className="pc-desc">Smaller experiments, tools and open-source work live on my GitHub.</p>
      <a className="pc-b fill" href={GITHUB} target="_blank" rel="noopener" tabIndex={hidden ? -1 : 0}>SEE GITHUB ↗</a>
      <p className="pc-keep mono">KEEP SCROLLING ↓</p>
    </div>
  );
}

/**
 * The page stays pinned while you scroll: scroll position drives which slide is in front.
 * Cursor position doesn't matter, and the page is released after the last slide (THERE'S MORE.).
 */
export default function ProjectsShowcase() {
  const [dim, setDim] = useState(() => calc(innerWidth, innerHeight));
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(null);
  const dimRef = useRef(dim); dimRef.current = dim;
  const idxRef = useRef(0);
  const st = useRef({ rot: -120, target: 0, intro: 0, t0: 0, vis: false });
  const track = useRef(null), ring = useRef(null), cards = useRef([]);

  useEffect(() => { const f = () => setDim(calc(innerWidth, innerHeight)); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);

  const scrollToIdx = useCallback(k => {
    const r = track.current.getBoundingClientRect(), total = r.height - innerHeight;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: scrollY + r.top + (clamp(k, 0, M - 1) / (M - 1)) * total, behavior: reduce ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const s = st.current, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { s.rot = 0; s.intro = 1; }
    let raf = 0;
    const onScroll = () => {
      const r = track.current.getBoundingClientRect(), total = r.height - innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 0, k = Math.round(p * (M - 1));
      if (k !== idxRef.current) { idxRef.current = k; s.target = -k * STEP; setIdx(k); }
    };
    const tick = () => {
      s.rot = fin(s.rot); s.target = fin(s.target);
      if (s.t0 && s.intro < 1) s.intro = 1 - Math.pow(1 - Math.min(1, (performance.now() - s.t0) / 1500), 3);
      s.rot += (s.target - s.rot) * (reduce ? 0.5 : 0.085);
      const { R } = dimRef.current;
      ring.current.style.setProperty("--i", s.intro.toFixed(4));
      ring.current.style.transform = `translateZ(${(-R * s.intro).toFixed(2)}px) rotateX(-5deg) rotateY(${s.rot.toFixed(3)}deg)`;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const ang = norm(i * STEP + s.rot), k = Math.cos(ang * Math.PI / 180);
        c.style.setProperty("--o", ((0.16 + 0.84 * clamp((k + 0.3) / 1.3)) * clamp(s.intro * 1.5)).toFixed(3));
        c.style.pointerEvents = k > 0 ? "auto" : "none";
        const front = Math.abs(ang) < STEP / 2 ? "1" : "0";
        if (c.dataset.front !== front) c.dataset.front = front;
      });
      raf = s.vis ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      s.vis = e.isIntersecting;
      if (s.vis) { if (!s.t0) s.t0 = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
    }, { rootMargin: "150px" });
    io.observe(track.current);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);

  const onClick = e => {
    const el = e.target.closest("[data-i]"); if (!el) return;
    const i = +el.dataset.i;
    if (i !== idxRef.current) { e.preventDefault(); e.stopPropagation(); scrollToIdx(i); }
  };

  const { W, H, R, fs } = dim, sw = W / S;
  return (
    <div className="pj" ref={track} style={{ height: `calc(100vh + ${(M - 1) * STEP_VH}vh)` }}>
      <div className="pj-stick">
        <div className="pj-top">
          <h2 className="sec-title">PROJECTS</h2>
          <span className="mono pj-count">{String(idx + 1).padStart(2, "0")} / {String(M).padStart(2, "0")}</span>
        </div>
        <div className="pj-scene" role="region" aria-label="Project gallery. Scroll the page to move through the projects.">
          <div className="pj-ring" ref={ring} onClickCapture={onClick} style={{ "--fs": fs }}>
            {SLIDES.map((p, i) => (
              <div className="rcard" key={p.id} data-i={i} ref={el => (cards.current[i] = el)}>
                {Array.from({ length: S }, (_, k) => {
                  const off = (k - (S - 1) / 2) * (sw / R) * 180 / Math.PI;
                  return (
                    <div className="rslice" key={k} style={{ width: sw + 1, height: H, marginLeft: -sw / 2, marginTop: -H / 2, transform: `rotateY(${i * STEP + off}deg) translateZ(calc(${R}px * var(--i, 0)))` }}>
                      <div className="pc-wrap" style={{ left: -k * sw }} aria-hidden={k !== 0}>
                        {p.more ? <MoreCard hidden={k !== 0} /> : <Card p={p} hidden={k !== 0} onBreakdown={() => i === idxRef.current && setOpen(i)} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="pj-ui">
          <button type="button" onClick={() => scrollToIdx(idx - 1)} disabled={idx === 0} aria-label="Previous project">←</button>
          <div className="pj-dots" role="tablist" aria-label="Projects">
            {SLIDES.map((p, i) => <button key={p.id} type="button" role="tab" aria-selected={i === idx} aria-label={p.title || "There's more"} className={i === idx ? "on" : ""} onClick={() => scrollToIdx(i)} />)}
          </div>
          <button type="button" onClick={() => scrollToIdx(idx + 1)} disabled={idx === M - 1} aria-label="Next project">→</button>
        </div>
        <p className="pj-hint mono">{idx === M - 1 ? "KEEP SCROLLING" : "SCROLL TO BROWSE"}</p>
      </div>
      {open !== null && <Breakdown project={SLIDES[open]} onClose={() => setOpen(null)} />}
    </div>
  );
}
