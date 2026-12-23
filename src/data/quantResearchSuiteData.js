// Lead project: featured on Home and first on the Projects tab. Figures match the public repository README.
export const quantResearchSuite = {
  id: 'quant-research-suite',
  accent: 'emerald',
  eager: true,
  category: 'Quantitative Finance · Currency Risk',
  title: 'Quant Research Suite',
  description:
    'How well do risk models warn of losses? Explore 21 years of ECB exchange rates, compare four portfolio rules and test six models on a basket of seven currencies.',
  findings: [
    'The equal-weight basket fell 16.80% from its peak in euro terms, before carry and trading costs.',
    'Losses exceeded the historical VaR forecast on 111 of 4,376 days. The overall rate was close to 2.5%, but the breaches clustered in time.',
  ],
  stats: [
    { value: '21 yrs', label: 'ECB exchange rates' },
    { value: '6', label: 'VaR and ES models' },
    { value: '4,376', label: 'Days backtested' },
    { value: '20', label: 'Page report (PDF)' },
  ],
  techStack: ['Python', 'Dash', 'Plotly', 'pandas', 'SciPy', 'LaTeX'],
  primaryActionLabel: 'Open Dashboard',
  primaryUrl: '/quant-research-suite/',
  reportUrl: '/quant-research-suite/Quant-Research-Suite.pdf',
  repoUrl: 'https://github.com/ruchirajayamaha/quant-research-suite',
  image: {
    preview: '/quant-research-suite/preview.png',
    full: '/quant-research-suite/preview.png',
    width: 1440,
    height: 807,
    alt: 'Currency risk dashboard showing the 16.80% decline from the July 2012 peak to the December 2025 low',
    caption: 'Currency risk · Executive overview',
    title: 'Quant Research Suite',
    summary: 'The blue line tracks the basket’s distance below its previous high. Open the dashboard to explore the worst days, alternative allocations and risk forecasts.',
  },
};
