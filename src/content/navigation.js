// =====================================================================
//  TOP MENU  —  src/content/navigation.js
// =====================================================================
//  The links in the floating menu bar at the top.
//
//   label : the text shown in the menu (rename freely!)
//   id    : which section it scrolls to. This must match an  id="..."
//           of a <section> in index.html - so only change `id` if you
//           also add/rename a section there.
//
//  The ORDER here should match the top-to-bottom order of the page.
//  To hide a link from the menu, delete its line.
// =====================================================================

export const NAV_ITEMS = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Projects", id: "work" },
  { label: "Arsenal", id: "skills" },
  { label: "Certificates", id: "certificates" },
  { label: "Journey", id: "journey" },
  { label: "Open To", id: "looking" },
  { label: "Contact", id: "contact" },
];
