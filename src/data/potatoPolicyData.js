const REPO = 'https://github.com/ruchirajayamaha/potato-import-policy';
const FILE = `${REPO}/blob/main`;
const THESIS = `${import.meta.env.BASE_URL}projects/potato-import-policy/thesis.pdf`;

// All figures come from the public repository's README, config and evidence notes.
export const potatoPolicy = {
  slug: 'potato-import-policy',
  title: 'Potato Import Policy in Sri Lanka',
  category: 'Operations Research · Forecasting · Econometrics',
  repoUrl: REPO,
  thesisUrl: THESIS,
  previewImage: `${import.meta.env.BASE_URL}projects/potato-import-policy/preview.svg`,
  summary:
    "How can Sri Lanka balance farmers' unsold harvests, consumer prices and government revenue when setting potato import levies and quotas? I combined seasonal forecasts, price analysis and goal programming to compare policy choices under different harvest and world-price scenarios.",
  techStack: ['Python', 'statsmodels', 'scikit-learn', 'SciPy', 'pandas', 'Goal Programming'],
  cardFindings: [
    'The average of past values for the same month had a mean absolute error of about 3,058 MT, against 3,728 MT for the seasonal naive forecast.',
    'In the simulation, the preferred levy depends on the scenario and the decision rule. It ranges from 27.5 to 35 real LKR/kg in the cases shown.',
  ],
  goals: [
    { who: 'Farmers', goal: 'Limit the harvest left unsold at a price floor.', target: 'Floor set at the 10th percentile of the observed local retail price' },
    { who: 'Consumers', goal: 'Keep the average potato price under a ceiling.', target: 'Ceiling set at the average price in the base case' },
    { who: 'Government', goal: 'Reach a monthly levy revenue target.', target: 'Target set at the median observed monthly levy revenue' },
  ],
  contribution: [
    'I compiled monthly production from Department of Census and Statistics tables, and prices and import quantities from HARTI Food Information Bulletins.',
    'I linked forecasting, price analysis and optimisation, so that each study supplies inputs to the policy model.',
    'I documented the evidence, assumptions and gaps behind each modelling choice, including a test that the model did not pass.',
  ],
  studies: [
    { key: 'A', name: 'Supply', question: 'How well can monthly production be forecast?', passes: 'Passes forecast errors to Study C as harvest shocks' },
    { key: 'B', name: 'Prices', question: 'How do imported prices, local prices and the levy move together?', passes: 'Passes price and levy estimates to Study C' },
    { key: 'C', name: 'Policy', question: 'Which levy or quota comes closest to all three goals?', passes: 'Solves the market for each policy and compares the shortfalls' },
  ],
  forecastErrors: [
    { model: 'Same-month mean', detail: 'average of past values for that month', mae: 3058, highlight: true },
    { model: 'Seasonal naive', detail: 'value from the same month last year', mae: 3728, highlight: false },
  ],
  levyResults: [
    { rule: 'Weighted goals, average month', asks: 'Which levy comes closest to the three goals when harvest and landed cost are at their base values?', low: 27.5, high: 30, value: '27.5 to 30', note: 'Tied: every levy tested in this range scores equally' },
    { rule: 'Minimax regret, seven scenarios', asks: 'Which single levy keeps the largest loss, compared with the best choice in each scenario, as small as possible?', low: 32.5, high: 32.5, value: '32.5', note: 'One fixed levy across all seven scenarios' },
    { rule: 'Weighted goals, high world price', asks: 'Which levy comes closest to the three goals when the landed cost is at its 90th percentile?', low: 35, high: 35, value: '35', note: 'Assumes the high cost is known in advance' },
  ],
  implications: [
    { title: 'Start with a simple seasonal benchmark', detail: 'For this production record, a same-month average had the lowest average error of the four main models. A more complex forecast should show a clear gain before it guides policy.' },
    { title: 'Name the decision rule first', detail: 'A levy tuned to one known scenario answers a different question from a levy meant to hold up across several. The numbers should not be read as competing estimates of one best rate.' },
    { title: 'Plan for harvest uncertainty', detail: 'The levy is set before the harvest is known. Comparing regret across scenarios shows what a fixed rate gives up when conditions change.' },
  ],
  limitations: [
    { title: 'Conditional simulation', detail: 'The levy values depend on the model, targets and scenarios. They are not a recommendation for an actual rate.' },
    { title: 'Weights are my assumption', detail: 'The goals have near-equal weights of 0.33, 0.33 and 0.34. They were not collected from farmers, consumers or officials.' },
    { title: 'Borrowed demand elasticity', detail: 'The value of 0.88 comes from a published estimate for a wider “Yams” food group that includes potatoes. It is not a potato-only estimate.' },
    { title: 'A rejected assumption', detail: 'The model links the levy’s estimated effects on imported prices and import quantities. A test rejects that link at the 5% level (p ≈ 0.032), so the pass-through value used is a modelling compromise.' },
    { title: 'Incomplete source details', detail: 'The HARTI records do not show the bulletin issue, market or averaging rule behind each price. Missing prices and quantities were left missing.' },
  ],
  resources: [
    { title: 'Thesis (PDF)', description: 'The full 91-page reading edition, with methods, results and references.', label: 'Read the thesis', url: THESIS },
    { title: 'GitHub repository', description: 'Analysis code, settings, tests and an overview of the findings.', label: 'Open repository', url: REPO },
    { title: 'Methods and evidence', description: 'Each modelling decision, the alternatives considered and the reason for the choice.', label: 'Read the notes', url: `${FILE}/references/literature_evidence.md` },
    { title: 'Input catalogue', description: 'Sources, coverage, column names and known gaps for the nine study files.', label: 'View the catalogue', url: `${FILE}/documentation/data_documentation.md` },
    { title: 'Run and test guide', description: 'Setup steps, the 59 standalone tests and what full reproduction needs.', label: 'Open the guide', url: `${FILE}/documentation/execution_guide.md` },
  ],
};
