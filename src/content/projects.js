// =====================================================================
//  PROJECTS  —  src/content/projects.js
// =====================================================================
//  Each { ... } block below is ONE project. It shows up as a card in the
//  spinning 3D carousel, with a "Breakdown" pop-up when clicked.
//
//  ── HOW TO ADD A PROJECT ─────────────────────────────────────────────
//   1. Save a screenshot inside the folder  public/projects/
//      (portrait ~800 × 1000 px looks best), e.g.  public/projects/05-notes-app.jpg
//   2. Copy the TEMPLATE block just below, paste it inside the list
//      (before the final  ];  ) and fill it in.
//   3. Save the file. The page refreshes by itself. That's it!
//      The numbers 01, 02, 03… and the "Projects" counter update automatically.
//
//  ── HOW TO REMOVE A PROJECT ──────────────────────────────────────────
//   Delete its whole block, from the opening  {  to the closing  },
//
//  ── HOW TO CHANGE THE ORDER ──────────────────────────────────────────
//   Cut a block and paste it somewhere else in the list.
//
//  ── TEMPLATE (copy me) ───────────────────────────────────────────────
//   {
//     title: "My App",
//     subtitle: "One-line description shown under the title",
//     category: "WEB APP",              // small label above the title (CAPITALS look best)
//     status: "live",                   // "live" | "prototype" | "in-progress"
//     poster: "05-my-app.jpg",          // file name inside public/projects/
//     description: "2-3 sentences about the project.",
//     highlights: ["Key feature one", "Key feature two"],  // ticks in the Breakdown pop-up
//     tags: ["React", "Tailwind"],      // tech stack chips
//     liveUrl: "https://my-app.com",    // the "Launch" button. Use null if there is none yet
//     githubUrl: null,                  // optional GitHub button. null = hidden
//     problem: "",                      // optional - leave "" to hide the box
//     solution: "",                     // optional - leave "" to hide the box
//   },
// =====================================================================

const PROJECT_LIST = [
  {
    title: "StudyForge",
    subtitle: "Focus & Study Workspace",
    category: "WEB APP",
    status: "live",
    poster: "01-studyforge.jpg",
    description: "A single-file React + Tailwind web app that puts focus and study tools in one workspace.",
    highlights: ["Focus and study tools in one workspace", "Single-file React + Tailwind app", "Live on GitHub Pages"],
    tags: ["React", "Tailwind"],
    liveUrl: "https://vineetinamdarr.github.io/StudyForge/",
    githubUrl: null,
    problem: "",
    solution: "",
  },
  {
    title: "ReLoop",
    subtitle: "Smart Circular Marketplace",
    category: "IDEATHON 2026 · TEAM SUTRA",
    status: "live",
    poster: "02-reloop.jpg",
    description: "A four-module circular economy platform built with Team Sutra for Ideathon 2026, featuring Scrap Vision, Book Loop, Sound Check and Impact tracking.",
    highlights: [
      "4 dedicated workflows: Scrap Vision, Book Loop, Sound Check & Impact",
      "Built and shipped rapidly with Team Sutra for Ideathon 2026",
      "Live interactive web app hosted on Streamlit Community Cloud",
    ],
    tags: ["Python", "Streamlit", "AI Vision"],
    liveUrl: "https://reloopai.streamlit.app",
    githubUrl: null,
    problem: "Reusable campus items, textbooks, and electronics frequently go to waste because valuation and matching are fragmented.",
    solution: "Designed and deployed a multi-tab Python + Streamlit marketplace unifying visual scrap assessment, book exchange, device checks, and sustainability metrics.",
  },
  {
    title: "Circular",
    subtitle: "Smart bin network for a campus",
    category: "HACKATHON PROTOTYPE",
    status: "prototype",
    poster: "03-circular.jpg",
    description: "A Streamlit smart-bin prototype for the Dayananda Sagar campus: live sorting with camera + Gemini, a bin network, trends monitor, AI advisor and pickup calendar.",
    highlights: ["Live sorting with camera + Gemini", "Bin network, monitor & trends, AI advisor", "Pickup calendar and disposal log, saved to an Excel workbook"],
    tags: ["Python", "Streamlit", "Gemini", "Excel"],
    liveUrl: null,
    githubUrl: null,
    problem: "",
    solution: "",
  },
  {
    title: "TextTone",
    subtitle: "Text-to-speech studio with AI",
    category: "WEB APP · AI",
    status: "in-progress",
    poster: "04-texttone.jpg",
    description: "Turns text into speech with voice, speed and pitch controls and word highlighting, plus AI tools to rewrite, summarise and translate.",
    highlights: ["Voice, speed and pitch controls", "Word highlighting while it speaks", "AI rewrite, summarise and translate", "Runs in the browser"],
    tags: ["HTML", "CSS", "JavaScript", "Gemini API"],
    liveUrl: null,
    githubUrl: null,
    problem: "",
    solution: "",
  },
];

// =====================================================================
//  ⛔ NOTHING BELOW THIS LINE NEEDS EDITING
//  It just adds the automatic number (01, 02…) and the coloured status pill.
// =====================================================================

// status word you write above  ->  [colour of the pill, default text on the pill]
const STATUS = {
  "live": { kind: "live", label: "Live demo" },
  "prototype": { kind: "proto", label: "Prototype" },
  "in-progress": { kind: "wip", label: "In progress" },
};

export const PROJECTS = PROJECT_LIST.map((p, i) => {
  if (!STATUS[p.status]) {
    console.warn(`[projects.js] "${p.title}": status "${p.status}" is not valid. Use "live", "prototype" or "in-progress".`);
  }
  return {
    ...p,
    id: p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    n: String(i + 1).padStart(2, "0"),
    status: STATUS[p.status] || STATUS["in-progress"],
  };
});
