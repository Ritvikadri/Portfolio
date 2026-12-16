import { useEffect, useState } from "react";
import GooeyNav from "../components/GooeyNav.jsx";
import useLight from "../components/useLight.js";
import { EMAIL, GMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../content/links.js";
import { NAV_ITEMS } from "../content/navigation.js";
import { PROFILE } from "../content/profile.js";

// The 3 round icons at the top-right: [tooltip text, link, icon drawing].
// Links come from src/content/links.js. To add a new icon you need its SVG path (e.g. from simpleicons.org).

const ICONS = [
  ["LinkedIn", LINKEDIN_URL, <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3Zm6.5 0h3.8v1.55h.06c.53-.95 1.83-1.95 3.76-1.95 4 0 4.75 2.5 4.75 5.8V21h-4v-5.2c0-1.25-.02-2.85-1.8-2.85s-2.07 1.35-2.07 2.75V21h-4.5Z" />],
  ["GitHub", GITHUB_URL, <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />],
  ["Email " + EMAIL, GMAIL_URL, <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 8.2L20 7.6V7H4v.6Z" />],
];
// Menu links come from src/content/navigation.js  ->  [label, section id]
const ITEMS = NAV_ITEMS.map(n => [n.label, n.id]);

export default function SiteHead() {
  const [active, setActive] = useState(0);
  const light = useLight();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      let k = 0;
      ITEMS.forEach(([, id], i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= innerHeight * 0.42) k = i; });
      setActive(k);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener("scroll", onScroll, { passive: true }); upd();
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); };
  }, []);
  useEffect(() => {
    if (!menu) return undefined;
    const onKey = e => { if (e.key === "Escape") setMenu(false); };
    const onResize = () => { if (innerWidth > 1200) setMenu(false); };
    addEventListener("keydown", onKey); addEventListener("resize", onResize);
    return () => { removeEventListener("keydown", onKey); removeEventListener("resize", onResize); };
  }, [menu]);
  const go = i => { const el = document.getElementById(ITEMS[i][1]); if (el) el.scrollIntoView({ behavior: "smooth" }); };
  return (
    <div className="sh">
      <div className="sh-status"><i /><span>{PROFILE.statusBadge}</span></div>
      <div className="sh-nav">
        <GooeyNav items={ITEMS.map(([label]) => ({ label }))} activeIndex={active} onChange={go} theme={light ? "light" : "dark"} size="sm"
          color="#2f6bff" activeTextColor="#ffffff" colors={["#62c9ff", "#2f6bff", "#7a4dff"]} particleCount={14} spread={52} animationTime={650} gooeyness={0.6} wobble={0.55} />
      </div>
      <div className="sh-end">
        {ICONS.map(([label, href, path]) => (
          <a key={label} href={href} aria-label={label} title={label} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">{path}</svg>
          </a>
        ))}
      </div>
      <button type="button" className="sh-burger" aria-expanded={menu} aria-controls="sh-menu" onClick={() => setMenu(m => !m)}>
        <i aria-hidden="true">{menu ? "✕" : "☰"}</i>{menu ? "Close" : ITEMS[active][0]}
      </button>
      {menu && (
        <nav id="sh-menu" className="sh-menu" aria-label="Sections">
          {ITEMS.map(([label], i) => (
            <button type="button" key={label} aria-current={i === active ? "true" : undefined} onClick={() => { setMenu(false); go(i); }}>{label}</button>
          ))}
        </nav>
      )}
    </div>
  );
}
