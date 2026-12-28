// =====================================================================
//  main.jsx  —  ⛔ YOU DON'T NEED TO EDIT THIS FILE
// =====================================================================
//  index.html contains empty "slots" (e.g. <div id="hero-root">).
//  This file fills each slot with a React component from /sections.
//  The words/pictures those components show come from /content.
// =====================================================================
import { createRoot } from "react-dom/client";

// --- page sections (the code that DRAWS things) ---
import Intro from "./sections/Intro.jsx";
import SiteHead from "./sections/SiteHead.jsx";
import Hero from "./sections/Hero.jsx";
import Marquee from "./sections/Marquee.jsx";
import AboutLanyard from "./sections/AboutLanyard.jsx";
import AboutCopy from "./sections/AboutCopy.jsx";
import FactsCards from "./sections/FactsCards.jsx";
import ProjectsCarousel from "./sections/ProjectsCarousel.jsx";
import MoreExpand from "./sections/MoreExpand.jsx";
import { SkillsCloud, SkillsNowLine } from "./sections/Skills.jsx";
import { CertificateCards, CertificateCount } from "./sections/Certificates.jsx";
import Journey from "./sections/Journey.jsx";
import OpenToCards from "./sections/OpenToCards.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
import { mountGlassRows } from "./components/GlassButton.jsx";

// --- page effects (plain JavaScript, no React) ---
import "./effects/index.js";

// --- styles (order matters: later files override earlier ones) ---
import "./styles/base.css";
import "./styles/react.css";
import "./styles/projects.css";
import "./styles/site.css";
import "./styles/theme.css";

// mount("slot id in index.html", Component)
const mount = (id, C) => { const el = document.getElementById(id); if (el) createRoot(el).render(<C />); };

mount("intro-root", Intro);               // opening animation
mount("site-head", SiteHead);             // top menu bar
mount("hero-root", Hero);                 // first screen
mount("marquee-root", Marquee);           // scrolling ribbon
mount("lanyard-root", AboutLanyard);      // 3D ID card
mount("about-copy-root", AboutCopy);      // ABOUT paragraph
mount("facts-root", FactsCards);          // 3 flip cards
mount("projects-root", ProjectsCarousel); // PROJECTS carousel
mount("more-root", MoreExpand);           // "There's more." screen
mount("skills-root", SkillsCloud);        // ARSENAL chips
mount("skills-now-root", SkillsNowLine);  // "Now learning" line
mount("certificate-track", CertificateCards); // CERTIFICATES strip
mount("certificate-count", CertificateCount); // "9 CERTIFICATES"
mount("journey-root", Journey);           // timeline
mount("looking-root", OpenToCards);       // "Open to" cards
mount("contact-root", Contact);           // contact buttons
mount("footer-root", Footer);             // footer text
mountGlassRows();                         // the "Let's talk" button (see index.html -> data-glass)
