# Ritvik K. — Portfolio

## ▶️ Run it
```bash
npm install        # only the first time
npm run dev        # opens a live preview - every time you save a file, the page updates
npm run build      # makes the final website in the  dist/  folder
```
> If you change the site title/description in `profile.js` and the browser tab doesn't update,
> stop the preview (`Ctrl + C`) and run `npm run dev` again.

---

## 🗺️ The 30-second map

```
portfolio-react/
├── public/                  ← 🖼️  YOUR PICTURES go here
│   ├── certificates/        ←     certificate images / PDFs
│   ├── projects/            ←     project screenshots
│   ├── card-front.png  card-back.png  band.png   ← the 3D ID card in "About"
│   └── more-bg.jpg          ←     background of the "There's more." screen
│
├── src/
│   ├── content/             ← ✏️  ★ THIS IS THE ONLY FOLDER YOU NEED TO EDIT ★
│   │   ├── profile.js           name, role, tagline, About text, counters, ribbon, footer
│   │   ├── links.js             email, GitHub, LinkedIn, contact buttons
│   │   ├── projects.js          the project carousel
│   │   ├── certificates.js      the certificate strip
│   │   ├── skills.js            skills chips + "now learning"
│   │   ├── journey.js           the timeline
│   │   ├── openTo.js            the 3 "Open to" cards
│   │   ├── facts.js             the 3 flip cards (The Stack / Obsessions / Right Now)
│   │   └── navigation.js        the top menu
│   │
│   ├── sections/            ← ⛔ code that DRAWS each part of the page (no need to touch)
│   ├── components/          ← ⛔ reusable effects (glass buttons, 3D card, carousel…)
│   ├── styles/              ← 🎨 colours & layout (CSS) - only if you want to restyle
│   └── main.jsx             ← ⛔ connects sections to index.html
│
├── index.html               ← the page skeleton (+ the big SECTION TITLES, see below)
└── public/script.js         ← ⛔ scroll / sparkle / animation engine
```

---

## ✏️ "I want to…"

| I want to…                              | Open this file                    |
|-----------------------------------------|-----------------------------------|
| **Add / remove a certificate**          | `src/content/certificates.js`     |
| **Add / remove a project**              | `src/content/projects.js`         |
| Add / remove a skill                    | `src/content/skills.js`           |
| Add / remove a timeline entry           | `src/content/journey.js`          |
| Change my name, role, tagline, About    | `src/content/profile.js`          |
| Change the "Hours" counter              | `src/content/profile.js` → `stats`|
| Change email / GitHub / LinkedIn        | `src/content/links.js`            |
| Change the "Open to" cards              | `src/content/openTo.js`           |
| Change the flip cards                   | `src/content/facts.js`            |
| Rename menu items                       | `src/content/navigation.js`       |
| Change a big section heading            | `index.html` (look for ✏️)        |

Every file starts with a comment block that explains it and has a **copy-paste TEMPLATE**.

---

## 🏅 Example: add a certificate (2 minutes)

1. Copy the picture into **`public/certificates/`** — e.g. `public/certificates/10-aws-cloud.jpg`
2. Open **`src/content/certificates.js`**, go to the end of the list, and paste this *before* the last `];`
   ```js
   {
     title: "AWS Cloud Basics",
     description: "Course Completion · AWS Academy · Dec 2026",
     file: "10-aws-cloud.jpg",
   },
   ```
3. Save. Done — the card appears, it's numbered **10** automatically, and the **Certificates counter** in the hero goes from 9 to 10 by itself.

**Remove one:** delete its whole `{ … },` block.
**Reorder:** cut and paste blocks.
PDFs work too (`file: "my-cert.pdf"`).

## 🚀 Example: add a project

1. Screenshot → `public/projects/05-my-app.jpg` (portrait, about 800 × 1000 px)
2. In **`src/content/projects.js`** copy the TEMPLATE, paste it before the last `];`, fill it in.
   - `status` is one of `"live"`, `"prototype"`, `"in-progress"`
   - No live link yet? `liveUrl: null` (the button shows "Launch · soon")
   - Leave `problem` / `solution` as `""` to hide those boxes in the Breakdown pop-up

---

## ⚠️ The 4 mistakes everyone makes (and how to spot them)

1. **Missing comma** between two `{ … }` blocks → the page goes blank. Every block ends with `},`
2. **Missing quote** — text must be wrapped like `"this"`. A `"` *inside* text needs a backslash: `"He said \"hi\""`
3. **Wrong file name** → the card shows without a picture. Open the browser console (`F12`) — it tells you which file wasn't found. The name must match exactly, including `.jpg` vs `.jpeg`.
4. Editing while the preview is **not running** — run `npm run dev` first.

If the page turns blank after an edit, look at the terminal where `npm run dev` runs: it shows the file and line of the typo.

---

## 🔤 Section headings (the one thing that lives in `index.html`)

Big headings like *"Proof of progress."* or *"The story so far"* have a scramble animation and are written in `index.html`. Search for ✏️ to find them. Only change the words between the tags.

## 🌍 Deploy
Run `npm run build` and upload the **contents of `dist/`** to GitHub Pages, Netlify or Vercel
(Vercel/Netlify: build command `npm run build`, output directory `dist`).
