# Christian Phil Tapungan — Portfolio

Personal portfolio built with **React**, **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** in a minimalist black-and-white editorial style.

## Getting Started

Install dependencies (if not already installed) and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Lint

```bash
npm run lint
npm run build
npm start
```

## Adding Your Portrait, Résumé, and Project Screenshots

Static assets live inside the `public/` folder:

1. **Hero Portrait (`public/images/christian-portrait.webp`)**
   - Use a **background-removed WebP image** (`transparent` background) so the `FULL-STACK / DEVELOPER` headline remains visible behind you.
   - Until this file is added, the hero automatically renders a clean monochrome placeholder.

2. **Résumé (`public/resume.pdf`)**
   - Place your PDF résumé at `public/resume.pdf`.
   - The **Download Résumé** button in the About section points directly to `/resume.pdf`.

3. **Project Screenshots (`public/images/projects/`)**
   - Default expected paths configured in `src/data/portfolio.ts`:
     - `public/images/projects/smartroom.webp`
     - `public/images/projects/flow-smart.webp`
     - `public/images/projects/z1p-pro.webp`
   - Any missing screenshot automatically displays a grayscale placeholder card.
   - If you add assets while the production server is running, re-run `npm run build` so the static build picks up the files.

## Editing Personal Details, Skills, Projects, and Links

All portfolio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Personal Info & Bio**: Edit `personalInfo` and `aboutContent`.
- **Skills**: Update `skillCategories` (Frontend, Backend and Database, Mobile Development, Design and Development Tools).
- **Projects**: Update `projects` (`title`, `description`, `technologies`, `screenshot`, `liveUrl`, `githubUrl`). Leave `liveUrl` or `githubUrl` as `""` to hide that link.
- **Contact Links**: Update `contactContent.links` (`email`, `github`, `linkedin`). Email is automatically formatted as a `mailto:` link, and any empty link is hidden from the page.

## Project Structure

- `src/app/layout.tsx` — Root layout, Google Fonts (`Plus Jakarta Sans` & `Inter`), metadata, skip link.
- `src/app/globals.css` — Theme tokens, smooth scrolling, hero stagger keyframes, `prefers-reduced-motion` rules.
- `src/app/page.tsx` — Main page assembling all sections and checking local `public/` assets.
- `src/data/portfolio.ts` — Centralized editable content, skills, projects, and links.
- `src/components/` — Reusable UI components (`Navbar`, `Hero`, `HeroPortrait`, `About`, `Skills`, `Projects`, `ProjectCard`, `Contact`, `Footer`, `Reveal`).
