import TiltedCard, { TiltedCardLayer } from "../components/TiltedCard.jsx";
import { FACT_CARDS } from "../content/facts.js"; // <- the words on the cards live here

// Adds the automatic number (01, 02, 03) to each card from src/content/facts.js
const CARDS = FACT_CARDS.map((c, i) => ({ ...c, n: String(i + 1).padStart(2, "0") }));
function Face({ c }) {
  return (
    <div className={`fc fc-${c.key}`} style={{ "--g": c.glow }}>
      <TiltedCardLayer depth={-14}><div className="fc-art" aria-hidden="true" /></TiltedCardLayer>
      <TiltedCardLayer depth={12}><span className="fc-num" aria-hidden="true">{c.n}</span></TiltedCardLayer>
      <TiltedCardLayer depth={30}>
        <div className="fc-body">
          <p className="fc-kick">{c.kicker}</p>
          <h3 className="fc-title">{c.title}</h3>
          <ul className="fc-list">{c.front.map(t => <li key={t}>{t}</li>)}</ul>
          <p className="fc-flip">CLICK TO FLIP ↻</p>
        </div>
      </TiltedCardLayer>
    </div>
  );
}

function Back({ c }) {
  return (
    <div className={`fc fc-back fc-${c.key}`} style={{ "--g": c.glow }}>
      <TiltedCardLayer depth={24}>
        <div className="fc-body">
          <p className="fc-kick">{c.title}</p>
          {c.back.map(([h, items]) => (
            <div key={h} className="fc-grp"><h4>{h}</h4><div className="fc-chips">{items.map(t => <span key={t}>{t}</span>)}</div></div>
          ))}
          <p className="fc-flip">CLICK TO FLIP BACK ↻</p>
        </div>
      </TiltedCardLayer>
    </div>
  );
}

export default function FactsCards() {
  return (
    <div className="fx">
      {CARDS.map((c, i) => (
        <TiltedCard
          key={c.key} captionText={c.title} showTooltip={false}
          containerWidth="100%" containerHeight="520px" imageWidth="min(350px,100%)" imageHeight="450px"
          radius={28} perspective={900} rotateAmplitude={14} scaleOnHover={1.06} glare={0.55} glareColor="#8fd3ff" shadow={0.8}
          floating introDelay={i * 150}
          style={{ "--tc-shadow-color": c.shadow, "--tc-rim-color": "rgba(98,201,255,.22)", "--tc-rim-light": "rgba(160,220,255,.3)" }}
          backContent={<Back c={c} />}
        >
          <Face c={c} />
        </TiltedCard>
      ))}
    </div>
  );
}
