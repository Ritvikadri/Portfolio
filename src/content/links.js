// =====================================================================
//  YOUR LINKS  —  src/content/links.js
// =====================================================================
//  Used by: the icons at the top of the page, the CONTACT buttons at the
//  bottom, and the "See GitHub" button in the "There's more" section.
//  Change a link here ONCE and it updates everywhere.
// =====================================================================

export const EMAIL = "ritvikadri@gmail.com";
export const GITHUB_URL = "https://github.com/Ritvikadri";

// TODO: paste your own LinkedIn profile address between the quotes,
// e.g. "https://www.linkedin.com/in/your-name/"
export const LINKEDIN_URL = "https://www.linkedin.com/";

// This opens a new Gmail "compose" window already addressed to you.
// (You don't need to change it - it is built from EMAIL above.)
export const GMAIL_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL;

// ---------------------------------------------------------------------
//  CONTACT BUTTONS (big glass buttons in the CONTACT section)
// ---------------------------------------------------------------------
//  label   : the text on the button
//  href    : where it goes
//  primary : true = bright blue button, leave it out for the see-through style
//
//  To ADD a button, copy one line and change it.   To REMOVE one, delete its line.
export const CONTACT_BUTTONS = [
  { label: EMAIL, href: GMAIL_URL, primary: true },
  { label: "GitHub ↗", href: GITHUB_URL },
  { label: "LinkedIn ↗", href: LINKEDIN_URL },
];
