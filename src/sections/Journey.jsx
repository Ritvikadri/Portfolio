import { useEffect, useRef, useState } from "react";
import { JOURNEY } from "../content/journey.js";

/** One timeline entry. It fades in the first time it scrolls into view. */
function Item({ item }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <li ref={ref} data-reveal="" className={seen ? "in" : ""}>
      <time>{item.date}</time>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </li>
  );
}

/** The timeline. Entries come from src/content/journey.js. */
export default function Journey() {
  return <>{JOURNEY.map(j => <Item key={j.date + j.title} item={j} />)}</>;
}
