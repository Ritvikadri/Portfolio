import GlassButton from "../components/GlassButton.jsx";
import LiquidWord from "../components/LiquidWord.jsx";
import { PROFILE } from "../content/profile.js"; // <- all the text on this screen comes from "banner" there
import "./Hero.css";

/** The first screen, laid out like the banner design. */
export default function Hero() {
  const b = PROFILE.banner;
  return (
    <div className="pf">
      <div className="pf-stage">
        <LiquidWord text={b.word} hidden={b.hiddenWord} />
        <img className="pf-laptop" src={import.meta.env.BASE_URL + "hero-laptop.webp"} alt="Laptop showing code, resting on a rock" />
        <div className="pf-intro">
          <p className="pf-hello">{b.hello}</p>
          <h1>{PROFILE.name.replace(/\.$/, "")}<i>.</i></h1>
          <h2>{b.title.map(t => <span key={t}>{t}</span>)}</h2>
          <p className="pf-pill">🎓 {b.college}</p>
          <p className="pf-text">{b.text}</p>
          <div className="pf-cta"><GlassButton href="#work">View work ↗</GlassButton></div>
          <p className="pf-motto">{PROFILE.motto.map(m => <span key={m}>{m}</span>)}</p>
        </div>
        <ul className="pf-stats">
          {b.stats.map(([n, label]) => <li key={label}><b>{n}</b><span>{label}</span></li>)}
        </ul>
      </div>
    </div>
  );
}
