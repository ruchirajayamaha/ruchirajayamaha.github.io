# Ruchira Jayamaha: portfolio

Source for [ruchirajayamaha.me](https://ruchirajayamaha.me), my portfolio in data science, machine learning, business intelligence and quantitative finance. I am a final-year Financial Mathematics and Industrial Statistics undergraduate at the University of Ruhuna.

## Featured projects

| Project | What it covers | Links |
| --- | --- | --- |
| Quant Research Suite | Currency risk over 21 years of ECB rates: four allocation rules and six VaR and ES models | [Dashboard](https://ruchirajayamaha.me/quant-research-suite/) · [Code](https://github.com/ruchirajayamaha/quant-research-suite) |
| QUANTFIN 360 | Python, DuckDB and a six-page Power BI report on nine ETFs | [Case study](https://ruchirajayamaha.me/#projects/quantfin-360) · [Code](https://github.com/ruchirajayamaha/quantfin-360) |
| Potato Import Policy in Sri Lanka | Forecasting, price analysis and goal programming for levy and quota choices | [Case study](https://ruchirajayamaha.me/#projects/potato-import-policy) · [Code](https://github.com/ruchirajayamaha/potato-import-policy) |
| Sri Lanka's GDP (published abstract) | Multiple linear regression on World Bank indicators, 1970 to 2023 | [Case study](https://ruchirajayamaha.me/#projects/sri-lanka-gdp) · [Code](https://github.com/ruchirajayamaha/sri-lanka-gdp-regression) |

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
- `src/views/`: one file per tab, plus the three case studies
- `public/quant-research-suite/`: static export of the Quant Research Suite dashboard
- `src/lib/`: hash routing, motion settings and the Monte Carlo maths

To publish a CV, add `public/resume.pdf` and set `RESUME_PDF_AVAILABLE` to `true` in `src/components/modals/ResumeModal.jsx`.

## Deployment

Pushing to `main` runs lint, tests and the build, then deploys to GitHub Pages.
