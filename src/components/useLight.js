import { useEffect, useState } from "react";

const isLight = () => document.documentElement.classList.contains("light-theme");

/** true while the light theme is on (the rope bulb toggles the class on <html>). */
export default function useLight() {
  const [light, setLight] = useState(isLight);
  useEffect(() => {
    const mo = new MutationObserver(() => setLight(isLight()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    setLight(isLight());
    return () => mo.disconnect();
  }, []);
  return light;
}
