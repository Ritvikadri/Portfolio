// =====================================================================
//  CERTIFICATES  —  src/content/certificates.js
// =====================================================================
//  Each { ... } block below is ONE certificate card in the sliding strip.
//
//  ── HOW TO ADD A CERTIFICATE ─────────────────────────────────────────
//   1. Put the picture (or PDF) inside the folder  public/certificates/
//      e.g.  public/certificates/10-my-new-certificate.jpg
//   2. Copy the TEMPLATE below, paste it inside the list (before the
//      final  ];  ) and fill it in.
//         title       → big text on the card
//         description → small text: type of certificate · who gave it · date
//         file        → the EXACT file name from step 1 (.jpg .png .webp or .pdf)
//   3. Save. The card appears, and the "Certificates" counter goes up by itself.
//      The numbers 01, 02, 03… are automatic too - no need to renumber.
//
//  ── HOW TO REMOVE A CERTIFICATE ──────────────────────────────────────
//   Delete its whole block, from the opening  {  to the closing  },
//   (You can leave the picture in the folder or delete it as well.)
//
//  ── HOW TO CHANGE THE ORDER ──────────────────────────────────────────
//   Cut a block and paste it somewhere else. Newest-first or oldest-first - your choice.
//
//  ── TEMPLATE (copy me) ───────────────────────────────────────────────
//   {
//     title: "Name of the certificate",
//     description: "Certificate of Completion · Organisation · Nov 20, 2026",
//     file: "10-my-new-certificate.jpg",
//     // link: "https://...",   // OPTIONAL: open this web address instead of the file
//   },
// =====================================================================

export const CERTIFICATES = [
  {
    title: "Code Clash 2.0",
    description: "Certificate of Participation · DSU International Affairs & Social Media · Oct 15–16, 2026",
    file: "01-code-clash-2.jpg",
  },
  {
    title: "Mini Project Contest 1",
    description: "Student of the Week · First Place · iamneo, an NIIT Venture",
    file: "02-mini-project-contest-1.jpg",
  },
  {
    title: "MidTerm Assessment",
    description: "Top 10 Students, ranked 5th · iamneo, an NIIT Venture",
    file: "03-midterm-top-10.jpg",
  },
  {
    title: "Ideathon 2026",
    description: "Certificate of Participation · Dayananda Sagar University",
    file: "04-ideathon-2026.jpg",
  },
  {
    title: "C++",
    description: "Professional Assessment Certification · Elevizo · Nov 7, 2026",
    file: "05-elevizo-cpp.jpg",
  },
  {
    title: "C Programming",
    description: "Professional Assessment Certification · Elevizo · Nov 7, 2026",
    file: "06-elevizo-c.jpg",
  },
  {
    title: "C Fundamentals",
    description: "Certificate of Completion · Nov 10, 2026",
    file: "07-c-fundamentals.jpg",
  },
  {
    title: "Commit Zero",
    description: "ACM Student Chapter, Dayananda Sagar University · Nov 11, 2026",
    file: "08-commit-zero.jpg",
  },
  {
    title: "Python Fundamentals",
    description: "Course Completion · Infosys Springboard · Nov 14, 2026",
    file: "09-python-fundamentals.jpg",
  },
];
