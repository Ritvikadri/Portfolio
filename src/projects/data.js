// Only facts from the portfolio / the owner's own descriptions. Empty strings = not written yet
// (the Breakdown shows "Write-up coming soon" instead of inventing content). Fill them in as you like.
export const GITHUB = "https://github.com/Ritvikadri";

export const PROJECTS = [
  {
    id: "studyforge", n: "01", category: "WEB APP", status: { kind: "live", label: "Live demo" },
    title: "StudyForge", sub: "Focus & Study Workspace",
    desc: "A single-file React + Tailwind web app that puts focus and study tools in one workspace.",
    bullets: ["Focus and study tools in one workspace", "Single-file React + Tailwind app"],
    tags: ["React", "Tailwind"],
    live: "https://vineetinamdarr.github.io/StudyForge/", github: null,
    preview: { type: "iframe", src: "https://vineetinamdarr.github.io/StudyForge/" },
    detail: { problem: "", solution: "", features: ["Focus and study tools in one workspace"], process: "", contribution: "", challenges: "" },
  },
  {
    id: "reloop", n: "02", category: "IDEATHON 2026 · TEAM SUTRA", status: { kind: "live", label: "Live demo" },
    title: "ReLoop", sub: "Smart Circular Marketplace",
    desc: "A Streamlit app built with Team Sutra for Ideathon 2026, organised into four tabs: Scrap Vision, Book Loop, Sound Check and Impact.",
    bullets: ["Four tabs: Scrap Vision, Book Loop, Sound Check & Impact", "Built with Team Sutra for Ideathon 2026"],
    tags: ["Python", "Streamlit", "AI Vision"],
    live: "https://reloopai.streamlit.app", github: null,
    preview: { type: "iframe", src: "https://reloopai.streamlit.app/?embed=true" },
    detail: { problem: "", solution: "", features: ["Scrap Vision", "Book Loop", "Sound Check", "Impact"], process: "", contribution: "", challenges: "" },
  },
  {
    id: "circular", n: "03", category: "HACKATHON PROTOTYPE", status: { kind: "proto", label: "Prototype" },
    title: "Circular", sub: "Smart bin network for a campus",
    desc: "A Streamlit smart-bin prototype for the Dayananda Sagar campus: live sorting with camera + Gemini, a bin network, trends monitor, AI advisor and pickup calendar.",
    bullets: ["Camera + Gemini live sorting", "Bin network, trends, AI advisor & pickup calendar"],
    tags: ["Python", "Streamlit", "Gemini", "Excel"],
    live: null, github: null,
    preview: { type: "panel", note: "No public demo yet. These are the app's pages; data is saved in an Excel workbook.",
      modules: ["Overview", "Live sorting", "Bin network", "Monitor & trends", "AI advisor", "Pickup calendar", "Disposal log"] },
    detail: { problem: "", solution: "", features: ["Live sorting (camera + Gemini)", "Bin network", "Monitor & trends", "AI advisor", "Pickup calendar", "Disposal log", "Data saved in an Excel workbook"], process: "", contribution: "", challenges: "" },
  },
  {
    id: "texttone", n: "04", category: "WEB APP · AI", status: { kind: "wip", label: "In progress" },
    title: "TextTone", sub: "Text-to-speech studio with AI",
    desc: "Turns text into speech with voice, speed and pitch controls and word highlighting, plus AI tools to rewrite, summarise and translate.",
    bullets: ["Voice, speed and pitch controls", "AI rewrite, summarise & translate"],
    tags: ["HTML", "CSS", "JavaScript", "Gemini API"],
    live: null, github: null,
    preview: { type: "image", src: "previews/texttone.jpg", note: "Screenshot of the TextTone homepage." },
    detail: { problem: "", solution: "", features: ["Voice, speed and pitch controls", "Word highlighting", "AI rewrite, summarise and translate", "Runs in the browser"], process: "", contribution: "", challenges: "" },
  },
];
