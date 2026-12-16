import { ALL_SKILLS, NOW_LEARNING } from "../content/skills.js";

/**
 * The ARSENAL chips. Skills come from src/content/skills.js.
 * Each chip gets a random-looking start position (the CSS variables below) so that
 * it flies in from a different spot and "assembles" as you scroll. Nothing to edit here.
 */
export function SkillsCloud() {
  return (
    <>
      {ALL_SKILLS.map((name, i) => (
        <span
          key={name}
          className="chip"
          style={{
            "--sx": Math.round(Math.sin(i * 12.9) * 700) + "px",
            "--sy2": Math.round(Math.cos(i * 7.3) * 420) + "px",
            "--sr": Math.round(Math.sin(i * 3.1) * 160) + "deg",
            "--d": ((i / ALL_SKILLS.length) * 0.5).toFixed(2),
          }}
        >
          {name}
        </span>
      ))}
    </>
  );
}

/** The small "NOW LEARNING → ..." line under the chips (from NOW_LEARNING in skills.js). */
export function SkillsNowLine() {
  return <>NOW LEARNING → {NOW_LEARNING.join(" · ")}</>;
}
