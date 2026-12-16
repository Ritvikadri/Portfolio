// =====================================================================
//  YOUR PROFILE  —  src/content/profile.js
// =====================================================================
//  The text at the top of the page (name, role, tagline), the ABOUT
//  paragraph, the little counters, the scrolling ribbon and the footer.
//
//  RULES FOR EDITING (applies to every file in this folder):
//   • Keep the quotes "like this" around text.
//   • Keep the comma at the end of each line.
//   • Don't delete the { } [ ] brackets - only change what is inside quotes.
//   • To make words glow/coloured, wrap them in **double stars**.
// =====================================================================

import { PROJECTS } from "./projects.js";
import { CERTIFICATES } from "./certificates.js";

export const PROFILE = {
  // ---- Browser tab + search engines (Google) ----
  siteTitle: "Ritvik K. — Portfolio",
  siteDescription: "Portfolio of Ritvik K. — B.Tech CSE student building AI apps, web products and Python tools.",

  // ---- Opening animation (the first 5 seconds) ----
  introWord: "PORTFOLIO", // the big word that flickers on

  // ---- HERO (the first screen) ----
  statusBadge: "Open to Collaborate",   // green pill in the top-left corner
  welcome: "WELCOME TO MY PORTFOLIO",   // tiny line above your name
  motto: ["DREAM", "CODE", "BUILD"],    // shown as  DREAM • CODE • BUILD
  name: "RITVIK K.",                    // the huge glowing name
  handle: "@ritvikadri",                // shown under your name
  role: "B.Tech CSE – Developer",
  // **double stars** = coloured word. Up to 3 get their own colour (blue, purple, teal).
  tagline: "Building innovative solutions with **code**, **creativity** and **curiosity**.",

  // The two buttons under the tagline.  (href "#work" = jump to the section with id="work")
  heroButtons: {
    primary: { label: "View My Work →", href: "#work" },
    secondary: { label: "Let’s Collaborate 🤝", href: "#contact" },
  },

  // ---- Counters in the glowing box at the bottom of the hero ----
  //  value : the number it counts up to
  //  suffix: optional text after the number, e.g. "+"
  //  Projects and Certificates are COUNTED AUTOMATICALLY from your lists,
  //  so when you add a certificate this number goes up by itself.
  //  Add or remove a { } line to show more/fewer counters (3 looks best).
  stats: [
    { label: "Projects", value: PROJECTS.length },
    { label: "Certificates", value: CERTIFICATES.length },
    { label: "Hours", value: 20, suffix: "+" },
  ],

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
    text: "Smaller experiments, tools and open-source work live on my GitHub.",
    buttonLabel: "See GitHub ↗", // goes to GITHUB_URL from links.js
  },

  // ---- Footer (very bottom of the page) ----
  footer: "DESIGNED & CODED BY HAND · REACT · THREE.JS · REACT BITS",
};
