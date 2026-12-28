// <Intro /> calls this when the opening animation is finished.
window.__introDone = () => {
  document.body.classList.remove("loading");
  document.body.classList.add("ready");
};
setTimeout(window.__introDone, 9000); // safety net
