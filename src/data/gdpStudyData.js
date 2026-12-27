const REPO = 'https://github.com/ruchirajayamaha/sri-lanka-gdp-regression';
const FILE = `${REPO}/blob/main`;
const ASSETS = `${import.meta.env.BASE_URL}projects/sri-lanka-gdp`;

// All figures come from the public repository's outputs/tables.
export const gdpStudy = {
  slug: 'sri-lanka-gdp',
  title: "Predicting Sri Lanka's GDP with Multiple Linear Regression",
  category: 'Published Abstract · Econometrics · Regression',
  repoUrl: REPO,
  reportUrl: `${ASSETS}/report.pdf`,
  previewImage: `${ASSETS}/preview.webp`,
  summary:
    "Which macroeconomic indicators move with Sri Lanka's GDP per capita? Our group tested five World Bank indicators from 1970 to 2023 with multiple linear regression in R. The abstract is published in the Proceedings of Mini Symposium 2026, University of Ruhuna.",
  techStack: ['R', 'ggplot2', 'Multiple Linear Regression', 'Best Subset Selection', 'Regression Diagnostics'],
  cardFindings: [
    'Domestic credit, foreign direct investment and trade explain 83.4% of the variance in log GDP per capita.',
    'Dropping population growth and capital formation did not significantly weaken the model (partial F-test, p = 0.095).',
  ],
  publication: {
    title: "Predicting Sri Lanka's Gross Domestic Product Using Multiple Linear Regression with Macroeconomic Indicators",
    authors: 'D.I.B. Samarasinghe, J.M.D.R.L. Jayamaha, H.K.T. Handagala, K. Gokul',
    supervisor: 'Dr. K.D. Prasangika',
    venue: 'Proceedings of Mini Symposium 2026, Department of Mathematics, Faculty of Science, University of Ruhuna, p. 38',
  },
  steps: [
    { title: 'Prepare the data', detail: 'Six World Bank series over 54 years. A straight-line trend on year fills 14 missing values.' },
    { title: 'Remove outliers', detail: 'Box plots flagged 1997, 2013 and 2017. The models use the remaining 51 years.' },
    { title: 'Choose the model', detail: 'Best-subset comparison and a partial F-test reduced five predictors to three.' },
    { title: 'Check assumptions', detail: 'Tests for normal residuals, constant variance, related predictors and related years.' },
  ],
  models: [
    { name: 'Full model', predictors: 'All five indicators', r2: '85.0%', adjusted: '83.4%', predicted: '81.1%' },
    { name: 'Reduced model', predictors: 'Domestic credit, FDI, trade', r2: '83.4%', adjusted: '82.3%', predicted: '80.7%' },
  ],
  coefficients: [
    { name: 'Domestic credit to private sector', published: '0.0257', natural: '0.0591', direction: 'Higher' },
    { name: 'Foreign direct investment', published: '0.2998', natural: '0.6903', direction: 'Higher' },
    { name: 'Trade', published: '−0.0116', natural: '−0.0268', direction: 'Lower' },
  ],
  limitations: [
    { title: 'Neighbouring years are related', detail: 'The Durbin-Watson statistic is 0.78, well below 2. The predictors stay significant with standard errors that allow for this, but the model does not remove the shared long-run trends.' },
    { title: 'Base-10 logarithm', detail: 'The report and abstract say natural log, but the data use base 10. The fit and p-values are unchanged. The table shows the coefficients in both forms.' },
    { title: 'Association, not cause', detail: 'The results do not show that more credit or investment raises GDP. Other factors are left out, and cause could run the other way.' },
    { title: 'Not tested on future years', detail: 'The fit is measured on the study period only, so it does not show how well the model would forecast.' },
  ],
  resources: [
    { title: 'Full report (PDF)', description: 'My 76-page case study report, as submitted in 2025.', label: 'Read the report', url: `${ASSETS}/report.pdf` },
    { title: 'GitHub repository', description: 'Data, R code, tables and figures. One script rebuilds and checks every result.', label: 'Open repository', url: REPO },
    { title: 'Corrections and limitations', description: 'What was corrected after the report was written, and what the model cannot show.', label: 'Read the notes', url: `${FILE}/docs/corrections-and-limitations.md` },
  ],
};
