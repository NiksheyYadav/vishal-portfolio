# Vishal Kumar Upadhyay: portfolio

Next.js (App Router) + Tailwind CSS 4. Static page, GitHub repos refreshed hourly.

## Concept

The page is a data pipeline. Scrolling moves one WebGL point cloud through four stages:
**raw data** (scatter), **clean** (lattice), **model** (clusters) and **insight** (trend line).
Each stage has its own colour world, and his content fills the stages.

- Point cloud: [OGL](https://github.com/oframe/ogl) shader, morphs on the GPU, reacts to the cursor
- Scroll: GSAP ScrollTrigger + Lenis; headings decode with GSAP ScrambleText
- `Ctrl/Cmd + K` opens a command menu (cmdk); `` ` `` opens a terminal (`help`, `whoami`, `sudo hire vishal`)
- Dark by default, light mode in the top bar
- `prefers-reduced-motion`: no smooth scroll, decode, reveals or cursor; the cloud shows a still frame per stage
- Heavy libraries load after first paint; the hero itself is plain HTML + CSS

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What to fill in

All content lives in `src/data/profile.ts`.

| Item | How |
| --- | --- |
| Resume | `public/resume.pdf` is in place; `showResume` in `src/data/profile.ts` toggles the buttons. Buttons open a preview sheet (Download, Share, Open PDF) that shows `public/resume-preview.webp`. If you change the PDF, re-render the preview: `pdftoppm -png -r 150 -singlefile public/resume.pdf /tmp/rp` then save `/tmp/rp.png` as `public/resume-preview.webp` |
| Photo | `public/photo.jpg` is in place; `photo` in `src/data/profile.ts` points to it |
| About text | Written from the supplied facts; edit `about` in `src/data/profile.ts` |
| Writing samples | Add entries to `writingSamples`; the section and its nav tab appear automatically once there is one |
| Hero pitch and proof tiles | `hook` and `proof` (each line maps to a fact in Experience / Achievements) |
| Project details | Add `description` / `href` to `featuredProjects` |

Writing samples are hidden until some are added.

## GitHub projects

`src/lib/github.ts` pulls the public repos of `Vishal-star24` (forks and archived
excluded), ranks by stars, then repos with a description, then recency. Repos with no
description show language and date only, so add a description on GitHub to improve a
card. If the API is unreachable, a stored snapshot is used. Optional `GITHUB_TOKEN`
env var lifts the anonymous rate limit.

## Deploy

Not deployed yet. When ready: import the repo in Vercel (no config needed).
