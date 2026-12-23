# Ruchira Jayamaha: portfolio

Source for [ruchirajayamaha.me](https://ruchirajayamaha.me), my portfolio in data science, machine learning, business intelligence and quantitative finance. I am a final-year Financial Mathematics and Industrial Statistics undergraduate at the University of Ruhuna.

## Featured project

| Project | What it covers | Links |
| --- | --- | --- |
| QUANTFIN 360 | Python, DuckDB and a six-page Power BI report on nine ETFs | [Case study](https://ruchirajayamaha.me/#projects/quantfin-360) · [Code](https://github.com/ruchirajayamaha/quantfin-360) |

The home page also has a Monte Carlo lab that simulates geometric Brownian motion in the browser and checks the result against the closed-form solution.

## Stack

React 19, Vite 8, Tailwind CSS 3, Framer Motion and KaTeX.

## Run locally

Needs Node 22.12 or later.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run lint` | Oxlint |
| `npm test` | Routing and content checks |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build |

## Where things are

- `src/data/`: all project, skill, education and certificate content
- `src/views/`: one file per tab, plus the QUANTFIN 360 case study
- `src/lib/`: hash routing, motion settings and the Monte Carlo maths

To publish a CV, add `public/resume.pdf` and set `RESUME_PDF_AVAILABLE` to `true` in `src/components/modals/ResumeModal.jsx`.

## Deployment

Pushing to `main` runs lint, tests and the build, then deploys to GitHub Pages.
