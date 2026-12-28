// Everything that reacts to the scroll position: heading "decode", progress rail,
// skill chips, timeline line, contact headline.
import { $, $$, clamp, root, reduceMotion } from "./utils.js";

const GLYPHS = "█▓▒░#$%&*+?!<>/\\{}[]01";

function scramble(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.classList.add("sc");
  if (reduceMotion) return;
  let f = 0;
  const total = Math.max(20, Math.round(text.length * 1.3));
  (function step() {
    f++;
    let out = "";
    for (let i = 0; i < text.length; i++) out += text[i] === " " || i < text.length * f / total ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    el.textContent = out;
    if (f < total) requestAnimationFrame(step); else el.textContent = text; // note: <br> inside a heading is not kept
  })();
}

// Scale "Let's build something loud." so it fills one line (wraps on phones).
function fitContact() {
  const h = $("#contact h2");
  if (!h) return;
  if (innerWidth <= 700) { h.style.whiteSpace = "normal"; h.style.fontSize = "clamp(44px,14vw,88px)"; return; }
  h.style.whiteSpace = "nowrap"; h.style.fontSize = "100px";
  const room = h.parentElement.clientWidth * .94, width = h.scrollWidth;
  if (width > 0) h.style.fontSize = Math.max(18, 100 * room / width) + "px";
}

export function initScrollScenes(resizeCanvases) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    scramble(e.target);
  }), { threshold: .2 });
  $$("[data-scramble]").forEach(el => io.observe(el));

  const sections = $$("[data-sec]"), railSec = $(".rail-sec"), railPct = $(".rail-pct");
  const skills = $("#skills"), journey = $("#journey"), contact = $("#contact");

  function onScroll() {
    const h = root.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
    root.style.setProperty("--sy", scrollY);
    root.style.setProperty("--prog", p);
    document.body.classList.toggle("scrolled", scrollY > 40);
    railPct.textContent = String(Math.round(p * 100)).padStart(2, "0");
    let current = sections[0];
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .5) current = s; });
    railSec.textContent = current.dataset.sec;
    const s = skills.getBoundingClientRect();
    skills.style.setProperty("--p", clamp(-s.top / Math.max(1, s.height - innerHeight)));
    const j = journey.getBoundingClientRect();
    journey.style.setProperty("--tp", clamp((innerHeight * .45 - j.top) / (j.height * .78)));
    const c = contact.getBoundingClientRect();
    contact.style.setProperty("--cp", clamp(1 - Math.abs(c.top + c.height / 2 - innerHeight / 2) / innerHeight));
  }

  const relayout = () => { resizeCanvases(); fitContact(); onScroll(); };
  relayout();
  document.fonts?.ready.then(relayout);
  addEventListener("load", relayout);
  addEventListener("resize", relayout);
  addEventListener("scroll", onScroll, { passive: true });

  // About section sits on pure black: fade the aurora while it is in view.
  new IntersectionObserver(([e]) => document.body.classList.toggle("in-about", e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" }).observe($("#about"));
}
