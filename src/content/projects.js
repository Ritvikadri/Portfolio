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
//      The numbers 01, 02, 03… update automatically.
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
  title: "BriefReady",
  subtitle: "AI-Powered Client Requirement Intelligence",
  category: "NATIONAL HACKATHON PROJECT",
  status: "live",
  poster: "briefready.webp",
  description: "An AI-powered platform that transforms unstructured client requests into structured project briefs, detects conflicting requirements, identifies ambiguities, and generates intelligent follow-up questions.",
  highlights: [
    "AI-powered project brief generation using Google Gemini",
    "Automatic detection of missing and conflicting requirements",
    "Project readiness scoring and scope analysis",
    "Evidence-based requirement extraction",
    "Intelligent clarification questions for clients",
    "Interactive user experience"
  ],
  tags: ["HTML", "PYTHON", "Gemini AI"],
  liveUrl: "https://briefready-8lkv.onrender.com/",
  githubUrl: "https://github.com/Ritvikadri/BriefReady",
  problem: "",
  solution: "",
  },
  {
  title: "Leaf Lens",
  subtitle: "AI-Powered Plant Disease Detection",
  category: "AI / MACHINE LEARNING",
  status: "live",
  poster: "leaflens.webp",
  description: "An AI-powered plant disease detection platform that uses deep learning and computer vision to identify leaf conditions from images, providing disease insights, confidence scores, and actionable treatment recommendations.",
  highlights: [
    "Plant disease classification using MobileNetV2",
    "Trained on PlantVillage and FieldPlant datasets (using kaggle)",
    "Recognises 47 conditions across 15 crops",
    "Live camera capture and image-based diagnosis",
    "Provides disease information, treatment, and prevention guidance"
  ],
  tags: ["Python", "TensorFlow", "MobileNetV2", "Flask", "Computer Vision"],
  liveUrl: "https://leaf-lens-ai.streamlit.app",
  githubUrl: "https://github.com/Ritvikadri/LeafLens",
  problem: "",
  solution: "",
  },
  {
    title: "Circular",
    subtitle: "Smart bin network for a campus",
    category: "HACKATHON PROJECT",
    status: "live",
    poster: "circular.webp",
    description: "A smart-bin prototype for the Dayananda Sagar campus: live sorting with camera + Gemini, a bin network, trends monitor, AI advisor and pickup calendar.",
    highlights: ["Live sorting with camera + Gemini", "Bin network, monitor & trends, AI advisor", "Pickup calendar and disposal log, saved to an Excel workbook"],
    tags: ["Python", "Streamlit", "Gemini API", "Excel"],
    liveUrl: "https://circularai.streamlit.app",
    githubUrl: "https://github.com/Ritvikadri/Circular_Waste_Managament_System",
    problem: "",
    solution: "",
  },
  {
    title: "ReLoop",
    subtitle: "Smart Circular Marketplace",
    category: "IDEATHON PROJECT",
    status: "live",
    poster: "reloop.webp",
    description: "A four-module circular economy platform built, featuring Scrap Vision, Book Loop, Sound Check and Impact tracking.",
    highlights: [
      "4 dedicated workflows: Scrap Vision, Book Loop, Sound Check & Impact",
      "Live interactive web app hosted on Streamlit Community Cloud",
    ],
    tags: ["Python", "Streamlit", "AI Vision", "Gemini API"],
    liveUrl: "https://reloopai.streamlit.app",
    githubUrl: "https://github.com/Ritvikadri/ReLoop_Waste_Managament_System",
    problem: "Reusable campus items, textbooks, and electronics frequently go to waste because valuation and matching are fragmented.",
    solution: "Designed and deployed a multi-tab Python + Streamlit marketplace unifying visual scrap assessment, book exchange, device checks, and sustainability metrics.",
  },
  {
  title: "CodeXpert",
  subtitle: "AI-Powered Code Intelligence Platform",
  category: "AI/ML PROJECT",
  status: "in-progress",
  poster: "codexpert.webp",
  description: "An AI-powered developer platform designed to analyze code, detect bugs, identify security vulnerabilities, and deliver intelligent insights to improve code quality and development workflows.",
  highlights: [
    "AI-powered code analysis and explanations",
    "Automated bug detection and debugging assistance",
    "Security vulnerability insights",
    "Code quality analysis and improvement suggestions",
    "Developer-focused AI assistance"
  ],
  tags: ["HTML5", "CSS","JS", "Python", "React", "Tailwind CSS","FastAPI", "Gemini AI"],
  liveUrl: null,
  githubUrl: "https://github.com/Ritvikadri/CodeXpert",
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
  "live": { kind: "live", label: "Live" },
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
