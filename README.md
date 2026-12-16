# EmOn — Student Portfolio

Portfolio for **Md. Aktaruzzman Emon** (brand: **EmOn**), CSE student at **University of Asia Pacific**.

## Run locally

```bash
git clone https://github.com/md-aktaruzzman-emon/My-Portfolio0.1.git
cd My-Portfolio0.1
npm install
npm run dev
```

Open the URL shown in the terminal (usually [http://localhost:5173](http://localhost:5173)).

## Production build

```bash
npm run build
npm run preview
```

## Edit your content

Most text lives in data files — no need to hunt through components:

| File | What to update |
|------|----------------|
| [`src/data/site.js`](src/data/site.js) | Name, brand EmOn, UAP education, contact, goals |
| [`src/data/projects.js`](src/data/projects.js) | GitHub repos (update when you add new public repositories) |
| [`src/data/skills.js`](src/data/skills.js) | Skill groups and tiers |

### LinkedIn

Set `contact.linkedin` in `site.js` to your profile URL when ready (currently shows “Connect on LinkedIn” placeholder).

### Education

Details are set for University of Asia Pacific — adjust semester text in `site.js` as you progress.

### Developer identity card

Hero details live in `site.identityCard` inside [`src/data/site.js`](src/data/site.js) — edit focus areas, languages, goals, and status there.

## Project structure

```
src/
  components/   # Navbar, Footer, cards, buttons
  sections/     # Hero, About, Skills, Projects, etc.
  data/         # Editable content
  hooks/        # Active section scroll spy
```

## Tech stack

- Vite + React
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (subtle scroll and hover animations)
- Lucide React icons
