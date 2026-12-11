# Vishal Kumar Upadhyay: portfolio

Next.js (App Router) + Tailwind CSS 4 + Motion. Dark by default, static page, GitHub repos refreshed hourly. Animations respect `prefers-reduced-motion`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What to fill in

All content lives in `src/data/profile.ts`.

| Item | How |
| --- | --- |
| Resume | Put the PDF at `public/resume.pdf`, then set `showResume: true` (buttons are hidden until then so the live site has no broken link) |
| Photo | Save `public/photo.jpg`, then set `photo: "/photo.jpg"` |
| About text | Set `about: ["paragraph one", "paragraph two"]` |
| Writing samples | Add entries to `writingSamples` (`title`, optional `outlet`, `href`) |
| Hero pitch and proof tiles | `hook` and `proof` (each line maps to a fact in Experience / Achievements) |
| Project details | Add `description` / `href` to `featuredProjects` |

Until set, photo, About and writing samples show dashed placeholder boxes.

## GitHub projects

`src/lib/github.ts` pulls the public repos of `Vishal-star24` (forks and archived
excluded), ranks by stars, then repos with a description, then recency. Repos with no
description show language and date only, so add a description on GitHub to improve a
card. If the API is unreachable, a stored snapshot is used. Optional `GITHUB_TOKEN`
env var lifts the anonymous rate limit.

## Deploy

Not deployed yet. When ready: import the repo in Vercel (no config needed).
