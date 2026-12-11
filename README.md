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
| Resume | `public/resume.pdf` is in place; `showResume` in `src/data/profile.ts` toggles the buttons |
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
