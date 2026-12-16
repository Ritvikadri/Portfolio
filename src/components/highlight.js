/**
 * Turns "a **b** c" into [["a ", false], ["b", true], [" c", false]]
 * so the **double-star** words from the content files can be shown highlighted.
 * (Used by the HERO tagline and the ABOUT paragraph.)
 */
export function parseHighlights(str) {
  return str.split(/\*\*(.+?)\*\*/g).map((t, i) => [t, i % 2 === 1]).filter(([t]) => t);
}
