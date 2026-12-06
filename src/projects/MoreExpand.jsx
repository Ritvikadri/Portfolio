import ScrollExpand from "../ScrollExpand.jsx";
import { GITHUB } from "./data.js";

const base = import.meta.env.BASE_URL;

/** Full-screen ending: the real ReactBits ScrollExpand, driven by the page scroll. */
export default function MoreExpand() {
  return (
    <ScrollExpand
      className="more-se"
      src={base + "more-bg.jpg"} alt="" title="THERE'S MORE." scrollHint="SCROLL"
      useWindowScroll startWidth={38} startHeight={54} startRadius={28} mediaZoom={1.3}
      scrollDistance={1.15} holdDistance={0.45} smoothing={0.12} overlayScrim={0.3}
    >
      <div className="more-ov">
        <h2 className="more-h">THERE'S MORE.</h2>
        <p className="more-sub">Everything else I'm building.</p>
        <p className="more-desc">Smaller experiments, tools and open-source work live on my GitHub.</p>
        <a className="more-cta" href={GITHUB} target="_blank" rel="noopener">SEE GITHUB <span aria-hidden="true">↗</span></a>
      </div>
    </ScrollExpand>
  );
}
