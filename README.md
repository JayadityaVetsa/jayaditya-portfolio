# Jayaditya Vetsa

[Jayaditya Vetsa’s portfolio](https://jayaditya-portfolio.vercel.app/) is built with React, TypeScript and Vite. The site leads with robotics work at UT Austin and UT Dallas, followed by papers, projects, campus teams and contact information.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The production build renders the React portfolio to HTML at build time. React hydrates that markup in the browser. If the public domain changes, update the canonical and profile metadata in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Updating the site

- Edit research notes, benchmark values, paper links and project entries in `src/data/portfolio.ts`. Keep the experiment scope with each measurement. The two bars in a figure share a scale starting at zero.
- Edit the introduction, biography, contact line and update date in `src/App.tsx`. Check the description and social metadata in `index.html` when the research focus changes.
- Replace `public/resume/jayaditya-vetsa-resume.pdf` with the intended public copy. The current file is the December 2026 internship résumé.
- Typography and responsive layout live in `src/index.css`. Newsreader and DM Sans are served locally through Fontsource.

## Project figures

Edit the project figures in `src/components/ProjectFigures.tsx`.

- SplineFlow-Panda uses the direction-change benchmark from `benchmark-direction-change-20260801T035145Z`. At each waypoint time, take the first sample at or after the waypoint, compute the 3D distance between executed and commanded positions, and keep the larger of the two layout errors. The chart shows centimeters.
- PatchProof summarizes the targeted tests in [the benchmark report](https://github.com/JayadityaVetsa/PatchProof/blob/main/docs/benchmarks/index.md). The full-suite results were inconclusive.
- The strategy chart uses the eight evaluation rows in `reports/alpha/REPORT.md` from the November simulator study. These are synthetic results after costs. Each scenario uses 50 runs of 4,000 events.
- The market buy example follows the simulator’s three-level order book test with ten units per ask and a one-cent tick. The slider varies the buy size against the same starting book.
- SphereShield uses the original PyBullet clip and poster in `public/demos`. It interpolates between a colliding pose and its checked correction.
- `public/projects` contains a screenshot from the FinDash demo with sample data and frame 00003 of the drone simulator’s map 1 baseline.

## Analytics

Vercel Web Analytics loads in production. Optional `resume_open` and `portfolio_link_click` events use the link label and require `VITE_TRACK_CLICKS=true` on a plan supporting custom events. Visits directly to the static PDF do not run the tracking code.
