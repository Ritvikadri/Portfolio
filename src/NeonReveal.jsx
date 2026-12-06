import { useEffect, useRef, useState } from "react";

/**
 * Neon Reveal for the hero title (blue/cyan). A neon bar ignites above the title,
 * a cone of light floods down, and the title flickers on inside it.
 * It drives the existing <h1 class="name"> through data-neon on its wrapper, so the
 * title stays real, selectable, accessible text.
 * NOTE: this is a recreation of the ReactBits Pro "Neon Reveal" effect, not its source.
 */
export default function NeonReveal() {
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const wrap = ref.current && ref.current.parentElement;
    if (!wrap) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = p => { wrap.dataset.neon = p; setPhase(p); };
    let t;
    const start = () => {
      if (reduce) { set("done"); return; }
      set("on");
      t = setTimeout(() => set("done"), 3400);
    };
    set("idle");
    if (document.body.classList.contains("ready")) { start(); return () => clearTimeout(t); }
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains("ready")) { mo.disconnect(); start(); }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => { mo.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <div ref={ref} className={"nr " + phase} aria-hidden="true">
      <i className="nr-cone" />
      <i className="nr-bar" />
    </div>
  );
}
