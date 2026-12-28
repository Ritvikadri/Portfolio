// Page effects that work directly on the HTML in index.html.
import "./intro.js";
import { initSmoothScroll } from "./smoothScroll.js";
import { initParticles } from "./particles.js";
import { initScrollScenes } from "./scrollScenes.js";
import { initThemeRope } from "./themeRope.js";
import { initCertificates } from "./certificates.js";

const particles = initParticles();
initSmoothScroll(particles.frame);
initScrollScenes(particles.resize);
initThemeRope(particles.spark);
initCertificates();
