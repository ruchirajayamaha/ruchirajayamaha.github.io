const BASE = `${import.meta.env.BASE_URL}projects/quantfin-360/`;
const REPO = 'https://github.com/ruchirajayamaha/quantfin-360';

export const quantfin360 = {
  slug: 'quantfin-360',
  hash: '#projects/quantfin-360',
  title: 'QUANTFIN 360',
  subtitle: 'Financial Data Science & Portfolio Intelligence',
  category: 'Power BI Dashboard · Financial Analytics · Quantitative Finance',
  repoUrl: REPO,
  previewImage: `${BASE}01_market_intelligence-preview.webp`,
  previewFullImage: `${BASE}01_market_intelligence.webp`,
  previewWidth: 1440,
  previewHeight: 807,
  shortDescription:
    'An end-to-end portfolio analytics platform combining reproducible Python quantitative modeling, a DuckDB/SQL star-schema warehouse, and a six-page Power BI report. Designed to evaluate multi-asset performance, uncover hidden risk concentration, compare walk-forward strategies after trading costs, and test the reliability of volatility forecasts and historical risk limits.',
  cardHighlights: [
    { value: '9', label: 'ETFs' },
    { value: '22', label: 'Macro Indicators' },
    { value: '6', label: 'Strategies' },
    { value: '6', label: 'Power BI Pages' },
    { value: '106', label: 'DAX Measures' },
  ],
  overview: {
    purpose:
      'QUANTFIN 360 bridges quantitative finance research and executive business intelligence in one reproducible workflow. Every metric visible in the Power BI report traces back to versioned data snapshots, contract-tested DuckDB exports, and canonical formulas reconciled independently across Python, SQL, and DAX.',
    researchQuestions: [
      'How did US equities, international equities, sovereign bonds, gold, and REITs perform across shifting rate and crisis regimes?',
      'How far does capital allocation diverge from actual variance risk contribution inside a 60/40 portfolio?',
      'Do optimization-based simulated strategies outperform simple benchmarks after realistic turnover and transaction costs?',
      'Does EWMA volatility forecasting improve upon a 63-day historical baseline, and is the difference statistically significant?',
      'Are rolling 252-day historical VaR limits calibrated reliably when extreme losses cluster?',
      'How wide is the gap between an illustrative in-sample efficient frontier and walk-forward out-of-sample execution?',
    ],
    scopeStats: [
      { value: '2012–2026', label: 'Full Data Window', detail: '3,749 NYSE sessions (2012–2014 warm-up)' },
      { value: '2015–2026', label: 'Reporting Window', detail: '2,995 sessions (simulated strategies: 2,994 from Jan 5)' },
      { value: '9 ETFs', label: 'Asset Universe', detail: 'SPY, QQQ, IWM, EFA, EEM, TLT, IEF, GLD, VNQ' },
      { value: '22 Series', label: 'FRED / ALFRED', detail: '21 real-time series + 1 ex-post indicator (estimated availability disclosed)' },
    ],
    universe: [
      { ticker: 'SPY', name: 'SPDR S&P 500 ETF Trust', assetClass: 'US Equity (Benchmark)' },
      { ticker: 'QQQ', name: 'Invesco QQQ Trust', assetClass: 'US Large-Cap Growth' },
      { ticker: 'IWM', name: 'iShares Russell 2000 ETF', assetClass: 'US Small Cap' },
      { ticker: 'EFA', name: 'iShares MSCI EAFE ETF', assetClass: 'Developed ex-US' },
      { ticker: 'EEM', name: 'iShares MSCI Emerging Markets', assetClass: 'Emerging Markets' },
      { ticker: 'TLT', name: 'iShares 20+ Year Treasury Bond', assetClass: 'Long Treasury' },
      { ticker: 'IEF', name: 'iShares 7–10 Year Treasury Bond', assetClass: 'Intermediate Treasury' },
      { ticker: 'GLD', name: 'SPDR Gold Shares', assetClass: 'Gold' },
      { ticker: 'VNQ', name: 'Vanguard Real Estate ETF', assetClass: 'US REITs' },
    ],
  },
  businessProblem: [
    {
      title: 'Performance Beyond Raw Returns',
      detail:
        'Comparing investments on headline return alone obscures volatility, drawdown depth, and shifting benchmark sensitivity. Stakeholders need consistent, risk-adjusted KPIs measured across identical inception dates.',
    },
    {
      title: 'Hidden Risk Concentration',
      detail:
        'Capital weights rarely match risk weights. A traditional 60/40 portfolio appears balanced in dollars, yet equity volatility dominates portfolio variance — especially when equity-bond correlations turn positive.',
    },
    {
      title: 'Costs & Overfitting in Strategy Selection',
      detail:
        'Hindsight efficient frontiers routinely overstate achievable Sharpe ratios. Evaluating rule-based strategies requires walk-forward estimation, execution lags, and explicit turnover cost modeling.',
    },
    {
      title: 'Forecast & Tail-Risk Reliability',
      detail:
        'Risk teams rely on volatility estimates and daily Value at Risk limits to size exposures. Testing whether those estimates hold during volatility clustering separates usable risk signals from false precision.',
    },
  ],
  dashboards: [
    {
      id: 'market-intelligence',
      index: '01',
      title: 'Market Intelligence',
      question: 'How did nine ETFs perform, how do they move together, and what is the macroeconomic backdrop?',
      preview: `${BASE}01_market_intelligence-preview.webp`,
      full: `${BASE}01_market_intelligence.webp`,
      width: 1440,
      height: 807,
      summary:
        'Compares cumulative growth of $10,000, total return rankings, pairwise daily return correlations, and latest point-in-time FRED macroeconomic indicators. Over 2015-01-02 to 2026-11-30, QQQ led at +596% and SPY returned +333%, while long Treasuries (TLT) lost 10%.',
      metrics: ['Total Return', 'Value of $10,000', 'CAGR', 'Volatility', 'Sharpe Ratio', 'Max Drawdown'],
    },
    {
      id: 'portfolio-analytics',
      index: '02',
      title: 'Portfolio Analytics',
      question: 'What did a portfolio earn, how did it compare with SPY, and which assets drove return?',
      preview: `${BASE}02_portfolio_analytics-preview.webp`,
      full: `${BASE}02_portfolio_analytics.webp`,
      width: 1440,
      height: 807,
      summary:
        'Evaluates wealth growth versus SPY, holding weights, asset-level return contributions, and calendar-year performance. The 60/40 reference portfolio grew $10,000 to $26,773 versus $43,276 for SPY (-165.03 pp) while reducing volatility by 40% (10.5% vs 17.6%).',
      metrics: ['Portfolio Return', 'Difference vs SPY (pp)', 'CAGR', 'Asset Allocation', 'Return Contribution'],
    },
    {
      id: 'risk-intelligence',
      index: '03',
      title: 'Risk Intelligence',
      question: 'How much could be lost, how does risk evolve over time, and where does portfolio risk originate?',
      preview: `${BASE}03_risk_intelligence-preview.webp`,
      full: `${BASE}03_risk_intelligence.webp`,
      width: 1440,
      height: 807,
      summary:
        'Pairs drawdown depth and rolling 63/252-day volatility and beta with Euler risk share decomposition and a multi-series risk comparison table. In the 60/40 reference portfolio, SPY represents 60% of capital but 97.4% of portfolio variance; TLT suffered a deeper standalone drawdown (-48.35%) than SPY (-33.72%).',
      metrics: ['Max Drawdown', 'VaR 95% & 99%', 'Expected Shortfall 95%', 'Rolling Beta', 'Asset Risk Share'],
    },
    {
      id: 'predictive-analytics',
      index: '04',
      title: 'Predictive Analytics',
      question: 'Can next-month volatility be forecast, and are historical daily loss limits well calibrated?',
      preview: `${BASE}04_predictive_analytics-preview.webp`,
      full: `${BASE}04_predictive_analytics.webp`,
      width: 1440,
      height: 807,
      summary:
        'Benchmarks untuned RiskMetrics EWMA (λ = 0.94) against a 63-day historical baseline across 142 non-overlapping 21-session windows, alongside Kupiec unconditional coverage tests for 252-day historical VaR. Forecasts track spikes after they occur rather than predicting crashes.',
      metrics: ['EWMA Forecast', '63-Day Baseline', 'Forecast MAE (pts)', 'RMSE (pts)', 'Kupiec p-Value'],
    },
    {
      id: 'portfolio-optimization',
      index: '05',
      title: 'Portfolio Optimization',
      question: 'Which asset mixes looked optimal in hindsight — and how does walk-forward reality compare?',
      preview: `${BASE}05_portfolio_optimization-preview.webp`,
      full: `${BASE}05_portfolio_optimization.webp`,
      width: 1440,
      height: 807,
      summary:
        'Plots the Ledoit-Wolf mean-variance efficient frontier (long-only, 40% cap) with distinct shapes for Minimum Variance (square) and Maximum Sharpe (diamond), separated explicitly from the walk-forward strategy table to prevent conflating in-sample hindsight with tradable results.',
      metrics: ['In-Sample Frontier', 'Min Variance', 'Max Sharpe', 'Optimal Weights', 'Walk-Forward Table'],
    },
    {
      id: 'strategy-backtesting',
      index: '06',
      title: 'Strategy & Backtesting',
      question: 'Which rule-based strategy performed best after costs across normal markets and crises?',
      preview: `${BASE}06_strategy_backtesting-preview.webp`,
      full: `${BASE}06_strategy_backtesting.webp`,
      width: 1440,
      height: 807,
      summary:
        'Compares six monthly rebalanced simulated trading strategies (1-session execution lag, net of 10 bp one-way costs) against cost-free SPY from a shared inception date (2015-01-05 to 2026-11-30). Plain 60/40 led the simulated strategies (0.64 Sharpe, $26,331), while Maximum Sharpe cushioned COVID 2020 (-4.0%) at higher annual cost drag (0.281%).',
      metrics: ['CAGR', 'Sharpe Ratio', 'Turnover / Year', 'Cost Drag / Year', 'Stress-Period Matrix'],
    },
  ],
  findings: [
    {
      tag: 'Risk Concentration',
      metric: '97.4%',
      unit: 'of 60/40 variance driven by SPY',
      headline: 'Capital balance masks equity risk dominance',
      detail:
        'In the 60/40 reference portfolio (60% SPY / 40% IEF, daily rebalanced, no costs) over 2015-01-02 to 2026-11-30, SPY represented 60% of capital but contributed 97.38% of portfolio variance because its volatility was 2.7× IEF (17.6% vs 6.5%). That share is regime-dependent: 88.9% in 2022 when correlations turned positive (+0.19), and 105.9% in 2020 when negative correlation (-0.51) meant bonds actively reduced risk.',
      whyItMatters:
        'Dollar-weight allocation charts can mislead decision-makers; risk-contribution monitoring reveals true exposure before stress arrives.',
    },
    {
      tag: 'Volatility Forecasting',
      metric: '4.39 vs 4.69',
      unit: 'pooled MAE (volatility points)',
      headline: 'EWMA edged the baseline — without statistical significance',
      detail:
        'Across 142 non-overlapping 21-session forecasts per series (2015-01-05 to 2026-11-11), untuned EWMA (λ = 0.94) recorded lower MAE than the 63-day historical baseline on all 11 series (pooled RMSE 7.78 vs 8.39 pts; SPY MAE 5.55 vs 5.99 pts). However, a paired test gave t = -1.3 across all series — consistent, yet not statistically significant — and both models react after volatility spikes rather than predicting crashes.',
      whyItMatters:
        'Reporting uncertainty honestly avoids deploying marginal or reactive model improvements under the illusion of predictive certainty.',
    },
    {
      tag: 'Tail-Risk Calibration',
      metric: '9 of 11',
      unit: 'series failed 99% VaR Kupiec test',
      headline: 'Historical 99% VaR understated extreme loss frequency',
      detail:
        'Evaluated across 2,994 trading days (2015-01-05 to 2026-11-30), rolling 252-day historical VaR 95% passed Kupiec coverage (p ≥ 0.05) for 7 of 11 series, whereas VaR 99% failed for 9 of 11 — always from too many breaches (SPY: 52 breaches, 1.74%, p = 0.0002). Slow window adaptation also produced clustering: for SPY, a breach followed a prior breach 16% of the time versus 5% otherwise.',
      whyItMatters:
        'Tail percentiles estimated from 252 observations rely on only two or three data points, making standard historical 99% limits unreliable in fast-moving drawdowns.',
    },
    {
      tag: 'Backtesting & Costs',
      metric: '0.64 vs 0.67',
      unit: 'Sharpe (60/40 net vs SPY cost-free)',
      headline: 'Simple 60/40 led simulated strategies; hindsight overstated optimization',
      detail:
        'Over the shared strategy comparison period (2015-01-05 to 2026-11-30), the plain 60/40 simulated trading strategy achieved a 0.64 Sharpe ratio (0.033%/yr cost drag) versus 0.67 for the cost-free SPY benchmark. The illustrative in-sample Maximum Sharpe frontier point reached 0.86, while the walk-forward Maximum Sharpe simulated strategy achieved 0.58 after costs (259.1%/yr turnover, 0.281%/yr drag). These two figures are not a controlled one-to-one comparison: the frontier uses static hindsight sample means without trading costs, whereas the walk-forward strategy re-estimates monthly on rolling 36-month past windows with Bayes-Stein shrinkage, a 1-session execution lag, and 10 bp one-way costs.',
      whyItMatters:
        'Separating in-sample illustrations from cost-adjusted walk-forward tests guards against mistaking optimization hindsight for repeatable skill.',
    },
  ],
  pipelineSteps: [
    { label: 'Market & Macro Data', detail: 'Yahoo Finance, FRED / ALFRED, Ken French, iShares/Nasdaq checks' },
    { label: 'Python Ingestion', detail: 'Timestamped snapshots, SHA-256 manifests, dividend audit' },
    { label: 'Parquet Staging', detail: 'Typed tables, NYSE calendar validation, 80 DQ checks' },
    { label: 'DuckDB & SQL', detail: 'PK/FK star schema, PIT macro ASOF JOIN, 46 SQL tests' },
    { label: 'Power Query (M)', detail: '47 queries, parameterised fnLoadCsv, Merge / Append / Unpivot' },
    { label: 'Semantic Model', detail: '32 tables, 40 active 1:* single-direction relationships' },
    { label: 'DAX Layer', detail: '106 measures (94 visible, 12 hidden helpers), validated vs Python' },
    { label: 'Interactive Report', detail: '6 pages, 2 hover tooltips, drill-through, 6 reset bookmarks' },
  ],
  technicalHighlights: [
    '47 Power Query queries (32 loaded tables + 15 helper queries) powered by a single DataFolder parameter and reusable fnLoadCsv function.',
    'Core ETL patterns implemented directly in M: Append (unified Series & Returns), Left-Outer Merge (macro coverage & correlation labels), Unpivot (long factor returns), and Filter (DataStartDate).',
    'Constellation star-schema semantic model: 32 tables (9 dimensions, 18 facts, 5 standalone DQ/audit tables) and 40 active many-to-one single-direction relationships.',
    '106 DAX measures total (94 visible across 10 display folders and 12 hidden guardrail helpers) enforcing single-series selection, common inception, and dynamic filter context — zero calculated columns.',
    'Time intelligence and rolling metrics (MTD, QTD, YTD, 63D/252D rolling volatility & beta, monthly-bucketed maximum drawdown optimized for speed).',
    'Walk-forward backtesting engine in Python/SciPy (SLSQP, Ledoit-Wolf shrinkage covariance, Bayes-Stein mean shrinkage, KKT optimality checks, 10 bp one-way costs).',
    'Predictive analytics and risk validation: untuned EWMA (λ = 0.94), 63-day baseline, historical VaR/Expected Shortfall, Kupiec coverage tests, and Newey-West HAC factor regressions.',
  ],
  diagrams: [
    {
      id: 'architecture-diagram',
      title: 'End-to-End Architecture Diagram',
      caption: 'Data flow from external sources through Python validation, DuckDB, contract-tested CSV exports, Power Query, TMDL semantic modeling, and the six-page PBIR report.',
      src: `${BASE}architecture.svg`,
      width: 1280,
      height: 560,
    },
    {
      id: 'semantic-model-diagram',
      title: 'Power BI Constellation Star Schema',
      caption: 'Visual map of all 32 semantic model tables (9 dimensions, 18 facts, 5 standalone DQ/audit tables) and 40 active single-direction relationships.',
      src: `${BASE}semantic_model.svg`,
      width: 1280,
      height: 680,
    },
  ],
  evidenceScreenshots: [
    {
      id: 'power-query',
      title: 'Power Query Editor (47 Queries)',
      label: 'ETL & Data Shaping',
      preview: `${BASE}09_power_query_editor-preview.webp`,
      full: `${BASE}09_power_query_editor.webp`,
      width: 1456,
      height: 772,
      caption:
        'Organised query groups (Parameters, Functions, Staging, Dimensions, Facts, Data Quality), custom fnLoadCsv loader, named applied steps, and 100% valid column-quality profiling on Macro Series.',
    },
    {
      id: 'model-view-returns',
      title: 'Model View — Returns & Strategies Star Schema',
      label: 'Data Modeling',
      preview: `${BASE}10_model_view_star_schema-preview.webp`,
      full: `${BASE}10_model_view_star_schema.webp`,
      width: 1456,
      height: 772,
      caption:
        'Dedicated diagram tab showing conformed dimensions on top, fact tables below, hidden surrogate keys, and strictly single-direction many-to-one relationships across six focused Model View tabs.',
    },
    {
      id: 'model-view-predictive',
      title: 'Model View — Forecasts & Efficient Frontier',
      label: 'Data Modeling',
      preview: `${BASE}12_model_view_forecasts_frontier-preview.webp`,
      full: `${BASE}12_model_view_forecasts_frontier.webp`,
      width: 1456,
      height: 772,
      caption:
        'Clean integration of Volatility Forecasts, VaR Backtest, Forecast Model, Frontier Portfolio, and Frontier Weights without introducing bidirectional filters or ambiguous paths.',
    },
    {
      id: 'dax-formula',
      title: 'DAX Formula — Asset Risk Contribution',
      label: 'DAX Implementation',
      preview: `${BASE}11_dax_risk_contribution-preview.webp`,
      full: `${BASE}11_dax_risk_contribution.webp`,
      width: 1456,
      height: 772,
      caption:
        'Verbatim Euler covariance decomposition implemented directly in DAX using CALCULATETABLE, ADDCOLUMNS, SUMMARIZE, and REMOVEFILTERS — feeding the 60/40 risk-share chart (SPY 97% vs 60% capital) directly underneath.',
    },
    {
      id: 'stress-tooltip',
      title: 'Report-Page Hover Tooltip (Stress Periods)',
      label: 'Interactive UX',
      preview: `${BASE}07_stress_tooltip-preview.webp`,
      full: `${BASE}07_stress_tooltip.webp`,
      width: 1440,
      height: 807,
      caption:
        'Hidden Stress tooltip page triggered on matrix hover, dynamically revealing the trigger series, return fall, peak date, trough date, and recovery status via DAX.',
    },
    {
      id: 'drill-through',
      title: 'Series Detail Drill-Through Page',
      label: 'Interactive UX',
      preview: `${BASE}08_drill_through_detail-preview.webp`,
      full: `${BASE}08_drill_through_detail.webp`,
      width: 1440,
      height: 807,
      caption:
        'Right-clicking any ETF, portfolio, or strategy opens Series Detail (shown here for Maximum Sharpe), displaying seven KPI cards, wealth path vs SPY, drawdown profile, and year-by-year excess returns in percentage points.',
    },
  ],
  techStack: [
    'Power BI',
    'Power Query',
    'DAX',
    'SQL',
    'DuckDB',
    'Python',
    'Pandas',
    'NumPy',
    'SciPy',
    'Statsmodels',
    'Git',
  ],
  validationItems: [
    { label: 'Full local validation suite', value: '264 automated pytest tests covering unit logic, data integrity, analytics, backtests, predictive models, warehouse checks, and Power BI integration (subset skips cleanly without local vendor data).' },
    { label: 'SQL & data-quality checks', value: '46 DuckDB SQL tests plus 80 ingestion data-quality checks (69 PASS, 3 WARN, 0 FAIL, 8 INFO), including negative controls that inject corrupted grids or future macro values.' },
    { label: 'Cross-layer reconciliation', value: 'Python vs SQL agreed within 1e-9; Power BI DAX regression verified 39,700 values across 35 queries with 0 numeric differences (largest discrepancy vs Python reference ~4e-14).' },
    { label: 'Corporate actions & macro availability', value: 'Two vendor dividend omissions (TLT 2012-11-01 and QQQ 2020-09-21) verified against iShares/Nasdaq records and corrected immutably; 21 real-time macro series are joined point-in-time using ALFRED first-release dates (with estimated availability lags disclosed where vintages were absent across 13 series), and USREC is flagged as ex-post.' },
  ],
  limitations: [
    'Survivorship bias: the 9-ETF universe was chosen ex post; all funds launched between 1993 and 2004 and survived through November 2026.',
    'Single historical path: strong US large-cap equity performance over 2015–2026 favours SPY and limits statistical power (142 non-overlapping monthly forecast windows per series).',
    'Transaction-cost assumptions: backtests charge a flat 10 bp one-way cost per unit of turnover and omit taxes, bid-ask variation, and market impact; SPY is benchmarked without costs.',
    'Non-synchronous closes: EFA and EEM trade in US hours after underlying markets close, which can modestly understate daily correlation with US equities.',
    'Macro availability limits: 21 of the 22 macroeconomic indicators use real-time release tracking; where genuine ALFRED vintages were absent (13 series, including 47.4% of DTWEXBGS and 16.3% of BAA10Y observations), estimated typical-lag availability dates are disclosed. USREC is an ex-post NBER recession indicator with no point-in-time release date.',
    'Forecasting & frontier scope: EWMA and the 63-day baseline react to shocks rather than predicting crashes, and the mean-variance efficient frontier is strictly in-sample. Forecasts and return contributions are computed for ETFs and reference portfolios, not for walk-forward simulated strategies.',
    'Data licensing & desktop scope: vendor datasets, cache.abf, and populated .pbix binaries are not redistributed; users rebuild exports locally from authorised sources. The Power BI layout targets desktop screens (1600×900).',
  ],
  resources: [
    {
      title: 'GitHub Repository',
      description: 'Complete source code, SQL scripts, automated tests, and documentation.',
      url: REPO,
      label: 'Explore Repo',
    },
    {
      title: 'Project Documentation',
      description: 'Main README with verified stats, findings, and local reproduction instructions.',
      url: `${REPO}#readme`,
      label: 'Read README',
    },
    {
      title: 'Dashboard Gallery',
      description: 'All six report pages, tooltips, drill-through, and Power BI visuals in context.',
      url: `${REPO}#dashboard-gallery`,
      label: 'View Gallery',
    },
    {
      title: 'Analytical Methodology',
      description: 'Canonical metric formulas shared across Python, SQL, and DAX.',
      url: `${REPO}/blob/main/docs/methodology/METRIC_DEFINITIONS.md`,
      label: 'View Formulas',
    },
    {
      title: 'Power BI Project Source',
      description: 'Portable PBIP, PBIR report JSONs, TMDL semantic model, and custom theme.',
      url: `${REPO}/tree/main/powerbi`,
      label: 'Browse PBIP',
    },
    {
      title: 'DAX Measure Documentation',
      description: 'Complete reference of all 106 DAX measures (94 visible across 10 display folders and 12 hidden helpers).',
      url: `${REPO}/blob/main/docs/powerbi/DAX_MEASURES.md`,
      label: 'Read DAX Docs',
    },
    {
      title: 'Architecture Overview',
      description: 'System architecture, DuckDB warehouse layers, and ER diagrams.',
      url: `${REPO}/blob/main/docs/architecture/ARCHITECTURE.md`,
      label: 'Architecture',
    },
    {
      title: 'Data Sources & Licensing',
      description: 'Source coverage, vintage handling, dividend corrections, and terms.',
      url: `${REPO}/blob/main/docs/data-dictionary/DATA_SOURCES_AND_LICENSING.md`,
      label: 'Licensing Docs',
    },
  ],
};
