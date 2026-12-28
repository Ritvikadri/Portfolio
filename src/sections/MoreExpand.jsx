import { useEffect, useRef } from "react";
import ScrollExpand from "../components/ScrollExpand.jsx";
import GlassButton from "../components/GlassButton.jsx";
import { GITHUB_URL } from "../content/links.js";
import { PROFILE } from "../content/profile.js"; // <- the words on this screen live in profile.js ("more")

const MORE = PROFILE.more;

const base = import.meta.env.BASE_URL;
const SCROLL_DISTANCE = 1.15;

/** Its own page after the projects: the real ReactBits ScrollExpand opens THERE'S MORE. to full screen.
 *  The picture fades out as it expands so the page's own background shows through (a seamless cut into the next section). */
export default function MoreExpand() {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current, track = el && el.querySelector(".scroll-expand__track");
    if (!track) return undefined;
    let raf = 0;
    const upd = () => { raf = 0; const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / (innerHeight * SCROLL_DISTANCE))); el.style.setProperty("--p", p.toFixed(4)); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); upd();
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div ref={root} className="more-wrap">
      <ScrollExpand
        src={base + "more-bg.webp"} alt="" title={MORE.heading} scrollHint="SCROLL"
        useWindowScroll startWidth={42} startHeight={58} startRadius={28} mediaZoom={1.25}
        scrollDistance={SCROLL_DISTANCE} holdDistance={0.45} smoothing={0.1} overlayScrim={0}
      >
        <div className="more-ov">
          <h2 className="more-h">{MORE.heading}</h2>
          <p className="more-sub">{MORE.subtitle}</p>
          <p className="more-desc">{MORE.text}</p>
          <GlassButton variant="primary" size="lg" href={GITHUB_URL}>{MORE.buttonLabel}</GlassButton>
        </div>
      </ScrollExpand>
    </div>
  );
}
