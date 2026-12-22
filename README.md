# Jayaditya Vetsa

A personal portfolio built with React, TypeScript and Vite. The site leads with robotics work at UT Austin and UT Dallas, followed by papers, projects, campus teams and contact information.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Updating the site

- Edit research notes, benchmark values, paper links and project entries in `src/data/portfolio.ts`. Keep the experiment scope with each measurement. The two bars in a figure share a scale starting at zero.
- Edit the introduction, biography, contact line and update date in `src/App.tsx`. Check the description and social metadata in `index.html` when the research focus changes.
- Replace `public/resume/jayaditya-vetsa-resume.pdf` with the intended public copy. The current file is the December 2026 internship résumé.
- Typography and responsive layout live in `src/index.css`. Newsreader and DM Sans are served locally through Fontsource.

## Media

Research charts use the reported benchmark values. The SplineFlow-Panda video and poster come from the [public comparison of two measured MuJoCo runs](https://github.com/JayadityaVetsa/SplineFlow-Panda/blob/main/docs/assets/action-representation-comparison.gif).

Each additional project has a matching MP4 and WebP in `public/demos`. The player requests the MP4 when someone opens a demo. Update the project’s `demo` entry when changing the clip or its source.

- FinDash, Gridwatch and QuantifyIQ show the local interfaces with sample inputs. Financial Tools AI uses archived guide screenshots.
- The drone clip uses saved simulator frames. SphereShield shows a PyBullet rendering of validation pose 3 and its correction, with interpolated poses between them.
- PatchProof, the order book, RTL FIFO and action recognition replay the Axios benchmark, simulation snapshots, C reference vectors and validation accuracy histories. The identity gateway replay uses response codes from a local test.
- The statistical arbitrage replay uses the June 17, 2026 baseline equity file for the mixed eight-stock basket. The project README reports a separate consumer staples experiment.

## Analytics

Vercel Web Analytics loads in production. Optional `resume_open` and `portfolio_link_click` events use the link label and require `VITE_TRACK_CLICKS=true` on a plan supporting custom events. Visits directly to the static PDF do not run the tracking code.
