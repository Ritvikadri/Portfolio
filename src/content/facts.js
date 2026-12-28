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
    front: ["Python", "C++/C", "HTML5", "CSS3", "JavaScript", "React", "Pandas, NumPy, Seaborn", "TensorFlow, PyTorch", "Flask, FastAPI"],
    // back: automatic from skills.js  (edit your skills THERE)
    back: [["Powered by Code", ["I work with Python and C/C++ for programming and problem-solving, alongside HTML5, CSS3, JavaScript, and React for building interactive web applications. My toolkit includes Flask and FastAPI for backend development, Pandas, NumPy, and Seaborn for data analysis, and TensorFlow and PyTorch for AI/ML development. I'm constantly expanding my technical expertise to build intelligent, scalable, and innovative solutions that address real-world challenges."]]],
  },
  {
    key: "obsessions",
    title: "OBSESSIONS",
    kicker: "Where my curiosity goes",
    glow: "#8f9bff",
    shadow: "rgba(110,110,255,.6)",
    front: ["Full-Stack Development", "AI / ML", "Cybersecurity", "Open-Source Development", "Systems & OS", "Emerging Technologies", "Startups & Entrepreneurship"],
    back: [["Always exploring", ["I'm driven by curiosity and a passion for technology, constantly exploring full-stack development, AI/ML, cybersecurity, and the systems that power the digital world. I enjoy diving into open-source development, discovering emerging technologies, and turning ideas into meaningful solutions. Beyond coding, I'm fascinated by startups and entrepreneurship, with the ambition to build innovative products that solve real-world problems and create lasting impact."]]],
  },
  {
    key: "now",
    title: "RIGHT NOW",
    kicker: "In progress",
    glow: "#3de0d0",
    shadow: "rgba(40,200,190,.5)",
    front: ["AI/ML Internship at Labmentix", "Building CodeXpert", "Learning JAVA", "Making open-source contributions", "Exploring Startup Opportunities"],
    back: [
      ["Building the core", ["I'm currently gaining hands-on experience through my AI/ML internship at Labmentix while building CodeXpert, an AI-powered developer platform. Alongside this, I'm expanding my programming skills by learning Java, contributing to open-source projects, and exploring startup opportunities. My focus is on continuous learning, building impactful products, and turning innovative ideas into reality."]],
    ],
  },
];
