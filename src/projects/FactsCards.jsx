import TiltedCard, { TiltedCardLayer } from "../TiltedCard.jsx";

// All content comes from the portfolio's existing THE STACK / OBSESSIONS / RIGHT NOW cards and Arsenal section.
const CARDS = [
  {
    key: "stack", n: "01", title: "THE STACK", kicker: "Tools of the trade", glow: "#62c9ff", shadow: "rgba(40,160,255,.6)",
    front: ["Python", "React", "Streamlit", "FastAPI", "Flask", "JavaScript", "Git", "AI APIs"],
    back: [["Languages", ["Python", "C", "JavaScript", "HTML", "CSS"]], ["Frameworks", ["React", "Tailwind", "Streamlit", "Flask", "FastAPI"]], ["Tools & APIs", ["Git", "Gemini API", "AI APIs"]]],
  },
  {
    key: "obsessions", n: "02", title: "OBSESSIONS", kicker: "Where my curiosity goes", glow: "#8f9bff", shadow: "rgba(110,110,255,.6)",
    front: ["Web dev", "AI / ML", "Systems & OS", "Networking", "Security", "Games & graphics", "Developer tools"],
    back: [["Always exploring", ["Web dev", "AI / ML", "Systems & OS", "Networking", "Security", "Games & graphics", "Developer tools"]]],
  },
  {
    key: "now", n: "03", title: "RIGHT NOW", kicker: "In progress", glow: "#3de0d0", shadow: "rgba(40,200,190,.5)",
    front: ["Building TextTone", "Learning C", "First open-source contributions"],
    back: [["Building", ["TextTone", "Text-to-speech studio with AI"]], ["Now learning", ["C beyond arrays", "Open-source workflows"]]],
  },
];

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
