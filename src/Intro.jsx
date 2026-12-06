import { useEffect, useState } from "react";

/* Neon Reveal intro: neon line ignites -> light floods down -> RITVIK K. -> WELCOME */
export default function Intro() {
  const [cls, setCls] = useState(""), [done, setDone] = useState(false), [gone, setGone] = useState(false);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, T = [];
    const add = (c, t) => T.push(setTimeout(() => setCls(x => x + " " + c), reduce ? 0 : t));
    add("s1", 300); add("s2", 1100); add("s3", 2900);
    const fin = () => { setDone(true); window.__introDone && window.__introDone(); T.push(setTimeout(() => setGone(true), 1300)); };
    T.push(setTimeout(fin, reduce ? 400 : 5600));
    addEventListener("click", fin); addEventListener("keydown", fin);
    return () => { T.forEach(clearTimeout); removeEventListener("click", fin); removeEventListener("keydown", fin); };
  }, []);
  if (gone) return null;
  return (
    <div className={"loader" + cls + (done ? " done" : "")} aria-hidden="true">
      <div className="nl" /><div className="nb" />
      <div className="nc"><h1 className="nn">Ritvik K.</h1><p className="nw">Welcome</p></div>
    </div>
  );
}
