import { createRoot } from "react-dom/client";
import Intro from "./Intro.jsx";
import FactsCards from "./projects/FactsCards.jsx";
import ProjectsShowcase from "./projects/ProjectsShowcase.jsx";
import MoreExpand from "./projects/MoreExpand.jsx";
import AboutLanyard from "./AboutLanyard.jsx";
import NeonReveal from "./NeonReveal.jsx";
import AboutCopy from "./AboutCopy.jsx";
import "./react.css";
import "./projects/projects.css";

const mount = (id, C) => { const el = document.getElementById(id); if (el) createRoot(el).render(<C />); };
mount("intro-root", Intro);
mount("facts-root", FactsCards);
mount("projects-root", ProjectsShowcase);
mount("more-root", MoreExpand);
mount("lanyard-root", AboutLanyard);
mount("neon-root", NeonReveal);
mount("about-copy-root", AboutCopy);
