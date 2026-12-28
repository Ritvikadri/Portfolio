// =====================================================================
//  YOUR PROFILE  —  src/content/profile.js
// =====================================================================
//  The text at the top of the page (name, college, intro), the ABOUT
//  paragraph, the banner numbers, the scrolling ribbon and the footer.
//
//  RULES FOR EDITING (applies to every file in this folder):
//   • Keep the quotes "like this" around text.
//   • Keep the comma at the end of each line.
//   • Don't delete the { } [ ] brackets - only change what is inside quotes.
//   • To make words glow/coloured, wrap them in **double stars**.
// =====================================================================

export const PROFILE = {
  // ---- Browser tab + search engines (Google) ----
  siteTitle: "Ritvik K - Portfolio",
  siteDescription: "Portfolio of Ritvik K. — B.Tech CSE student building AI apps, web products and Python tools.",

  // ---- Opening animation (the first 5 seconds) ----
  introWord: "PORTFOLIO", // the big word that flickers on

  // ---- HERO (the first screen) ----
  statusBadge: "Open to Collaborate",   // pill in the top-left corner
  motto: ["DREAM • BUILD • REPEAT"],    // shown as  DREAM • BUILD • REPEAT
  name: "RITVIK K.",

  // ---- HOME BANNER ----
  banner: {
    word: "PORTFOLIO",
    hiddenWord: "DEVELOPER",   // shown inside the bubbles
    hello: "Hello, I’m",
    title: ["Aspiring Software Engineer", "& Tech Entrepreneur"],
    college: "B.Tech CSE ’30  |  Dayananda Sagar University",
    text: "I build intelligent apps, full-stack products, and AI solutions. Currently an AI/ML Intern at Labmentix.",
    stats: [["8+", "Projects built"], ["3+", "Hackathons & ideathons"], ["4+", "Certifications"]],
  },

  // ---- ABOUT paragraph (words light up as you scroll) ----
  // **double stars** = the words that glow brighter.
  about:
    "I'm a CSE student at Dayananda Sagar University passionate about **software development**, **AI**, and **cybersecurity**, " +
    "building practical projects and learning through hands-on experience. My goal is to become a skilled software engineer and " +
    "**entrepreneur**, and to build a startup that uses innovation to solve real-world problems.",

  // ---- Scrolling outline-text ribbon between HERO and ABOUT ----
  // Two rows of words. A ✦ is added between them automatically.
  marquee: {
    topRow: ["AI", "ML", "WEB DEVELOPMENT", "PYTHON", "OPEN SOURCE"],
    bottomRow: ["STREAMLIT", "REACT", "FASTAPI", "FLASK", "PYTHON", "C++", "GIT"],
  },

  // ---- "THERE'S MORE." full-screen section after the projects ----
  more: {
    heading: "THERE'S MORE.",
    subtitle: "Everything else I'm building.",
    text: "Software, experiments, tools and open-source work live on my GitHub.",
    buttonLabel: "See GitHub ↗", // goes to GITHUB_URL from links.js
  },

  // ---- Footer (very bottom of the page) ----
  footer: "© 2027 Ritvik K - B.Tech CSE '30 | Dayananda Sagar University",
};
