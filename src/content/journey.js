// =====================================================================
//  JOURNEY  —  src/content/journey.js
// =====================================================================
//  The timeline ("The story so far"). Each { ... } block is one milestone.
//  They are shown top-to-bottom in the order written here
//  (oldest first -> "Now" last works well).
//
//  ── HOW TO ADD A MILESTONE ───────────────────────────────────────────
//   Copy the TEMPLATE, paste it where you want it in the list, fill it in.
//  ── HOW TO REMOVE ONE ────────────────────────────────────────────────
//   Delete its whole block, from  {  to  },
//
//  ── TEMPLATE (copy me) ───────────────────────────────────────────────
//   {
//     date: "Dec 1, 2026",        // shown in small letters above the title ("2026", "Now"… anything)
//     title: "What happened",
//     text: "One or two sentences about it.",
//   },
// =====================================================================

export const JOURNEY = [
  {
    date: "2026",
    title: "Circular",
    text: "Built a smart recycling prototype for a hackathon, with camera + Gemini sorting.",
  },
  {
    date: "2026",
    title: "ReLoop · Ideathon",
    text: "Teamed up as Team Sutra to build and deploy a circular marketplace.",
  },
  {
    date: "Nov 10, 2026",
    title: "C Fundamentals",
    text: "Completed the C Fundamentals section and earned the certificate.",
  },
  {
    date: "Nov 11, 2026",
    title: "Commit Zero",
    text: "Attended the \"From Zero to Your First Open Source Contribution\" workshop by the ACM Student Chapter, Dayananda Sagar University.",
  },
  {
    date: "Nov 14, 2026",
    title: "Python Fundamentals",
    text: "Completed the Infosys Springboard Python Fundamentals course.",
  },
  {
    date: "Now",
    title: "Open source & TextTone",
    text: "Looking for an open-source organisation to join, and building a text-to-speech studio.",
  },
];
