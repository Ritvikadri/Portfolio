// =====================================================================
//  SKILLS  —  src/content/skills.js
// =====================================================================
//  Edit your skills ONCE here. They appear in two places automatically:
//    1. the "ARSENAL" section  (chips that fly together as you scroll)
//    2. the back side of the "THE STACK" flip card
//
//  ── HOW TO ADD A SKILL ───────────────────────────────────────────────
//   Add a new  "Name",  inside the right group's  items: [ ... ]  list.
//
//  ── HOW TO REMOVE A SKILL ────────────────────────────────────────────
//   Delete that  "Name",  from the list.
//
//  ── HOW TO ADD A NEW GROUP (e.g. "Databases") ────────────────────────
//   Copy one  { title: ..., items: [...] },  line and change it.
//   (3 groups fit nicely on the flip card; more will still work.)
// =====================================================================

export const SKILL_GROUPS = [
  { title: "Languages", items: ["Python", "C", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks", items: ["React", "Tailwind", "Streamlit", "Flask", "FastAPI"] },
  { title: "Tools & APIs", items: ["Git", "Gemini API", "AI APIs"] },
];

// "NOW LEARNING →" line under the chips, and "Now learning" on the RIGHT NOW card.
export const NOW_LEARNING = ["C beyond arrays", "Open-source workflows"];

// ⛔ Not for editing: a flat list of every skill, used by the chips.
export const ALL_SKILLS = SKILL_GROUPS.flatMap(g => g.items);
