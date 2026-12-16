import { PROFILE } from "../content/profile.js";

// Joins ["AI","ML"] into "AI ✦ ML ✦ " and repeats it 3 times so the ribbon is long enough to scroll.
const row = words => words.map(w => w + " ✦ ").join("").repeat(3);

/** The two scrolling outline-text rows between HERO and ABOUT. Words come from src/content/profile.js ("marquee"). */
export default function Marquee() {
  const { topRow, bottomRow } = PROFILE.marquee;
  return (
    <>
      <div className="mq">{row(topRow)}</div>
      <div className="mq r">{row(bottomRow)}</div>
    </>
  );
}
