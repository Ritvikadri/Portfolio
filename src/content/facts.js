// =====================================================================
//  FLIP CARDS ("THE STACK" / "OBSESSIONS" / "RIGHT NOW")  —  src/content/facts.js
// =====================================================================
//  Three tilting 3D cards right under ABOUT. Click a card to flip it.
//
//   front : the short list shown on the FRONT of the card
//   back  : the groups shown on the BACK  ->  [ "Group heading", ["item", "item"] ]
//
//  Skills on THE STACK's back come from skills.js, and "Now learning" on
//  the RIGHT NOW card comes from skills.js too - so you rarely edit those here.
//
//  To change what a card says: edit the words inside the quotes.
//  To remove a card: delete its whole block. (Cards are numbered automatically.)
//  `key` picks the card's special look - keep "stack", "obsessions" or "now"
//  (a new card with any other key just gets the plain look).
//  `glow` and `shadow` are the card's colours (any CSS colour works).
// =====================================================================

import { SKILL_GROUPS, NOW_LEARNING } from "./skills.js";

export const FACT_CARDS = [
  {
    key: "stack",
    title: "THE STACK",
    kicker: "Tools of the trade",
    glow: "#62c9ff",
    shadow: "rgba(40,160,255,.6)",
    // front: your headline tools (pick any you like)
    front: ["Python", "React", "Streamlit", "FastAPI", "Flask", "JavaScript", "Git", "AI APIs"],
    // back: automatic from skills.js  (edit your skills THERE)
    back: SKILL_GROUPS.map(g => [g.title, g.items]),
  },
  {
    key: "obsessions",
    title: "OBSESSIONS",
    kicker: "Where my curiosity goes",
    glow: "#8f9bff",
    shadow: "rgba(110,110,255,.6)",
    front: ["Web dev", "AI / ML", "Systems & OS", "Networking", "Security", "Games & graphics", "Developer tools"],
    back: [["Always exploring", ["Web dev", "AI / ML", "Systems & OS", "Networking", "Security", "Games & graphics", "Developer tools"]]],
  },
  {
    key: "now",
    title: "RIGHT NOW",
    kicker: "In progress",
    glow: "#3de0d0",
    shadow: "rgba(40,200,190,.5)",
    front: ["Building TextTone", "Learning C", "First open-source contributions"],
    back: [
      ["Building", ["TextTone", "Text-to-speech studio with AI"]],
      ["Now learning", NOW_LEARNING], // automatic from skills.js
    ],
  },
];
