import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { potatoPolicy } from '../data/potatoPolicyData';
import { quantfin360 } from '../data/quantfin360Data';
import { useMotionVariants } from '../lib/motion';
import { ImageLightbox } from '../components/projects/DashboardGallery';
import ProjectCard from '../components/projects/ProjectCard';

const BASE = `${import.meta.env.BASE_URL}projects/`;

export default function ProjectsView({ onOpenProject, onOpenQuantfin, onOpenPotatoPolicy }) {
  const { cardContainerVariants } = useMotionVariants();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const unifiedProjects = useMemo(() => {
    const [cse, churn, yieldOpt] = projectsData;

    return [
      {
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
      },
      {
        id: potatoPolicy.slug,
        accent: 'amber',
        eager: false,
        category: potatoPolicy.category,
        title: potatoPolicy.title,
        description: potatoPolicy.summary,
        findings: potatoPolicy.cardFindings,
        techStack: potatoPolicy.techStack,
        primaryActionLabel: 'View Case Study',
        primaryActionType: 'case-study',
        repoUrl: potatoPolicy.repoUrl,
        onPrimaryAction: onOpenPotatoPolicy,
        image: {
          preview: potatoPolicy.previewImage,
          full: potatoPolicy.previewImage,
          width: 1440,
          height: 807,
          alt: 'Diagram linking a supply forecast study and a price study to a policy study. Same-month mean error is about 3,058 MT against 3,728 MT. Simulated levies are 27.5 to 30, 32.5 and 35 real LKR per kg.',
          caption: 'How the three studies connect',
          title: potatoPolicy.title,
          summary:
            'Forecast errors and price estimates feed a policy simulation. The levies depend on the model, targets and scenario, and are not a recommended rate.',
        },
      },
      {
        id: 'quantfin-360',
        accent: 'cyan',
        eager: false,
        category: 'Power BI Dashboard · Financial Analytics · Quantitative Finance',
        title: 'QUANTFIN 360 – Financial Analytics & Portfolio Risk Dashboard',
        description:
          'End-to-end Power BI dashboard and Python/DuckDB analytics platform evaluating 9 ETFs, 22 macroeconomic indicators, and 6 walk-forward simulated strategies across 106 DAX measures (94 visible, 12 hidden helpers).',
        findings: [
          'In the 60/40 reference portfolio, SPY holds 60% of capital but drives 97.4% of portfolio variance (2015–2026).',
          '60/40 simulated strategy achieved 0.64 Sharpe net of costs vs 0.67 for cost-free SPY; 9/11 series failed 99% VaR.',
          'EWMA (λ = 0.94) lowered pooled volatility MAE to 4.39 vs 4.69 pts (not statistically significant).',
        ],
        techStack: ['Power BI', 'DAX', 'Power Query', 'Python', 'DuckDB', 'SQL', 'SciPy'],
        primaryActionLabel: 'View Case Study',
        primaryActionType: 'case-study',
        repoUrl: quantfin360.repoUrl,
        onPrimaryAction: onOpenQuantfin,
        image: {
          preview: quantfin360.previewImage,
          full: quantfin360.previewFullImage,
          srcSet: `${quantfin360.previewImage} 800w, ${quantfin360.previewFullImage} 1440w`,
          width: 1440,
          height: 807,
          alt: 'QUANTFIN 360 Power BI Market Intelligence dashboard showing growth of $10,000, ETF rankings, correlation matrix, and FRED macro indicators',
          caption: 'Market Intelligence · Static Power BI preview',
          title: 'QUANTFIN 360 — Market Intelligence (Power BI Dashboard)',
          summary:
            'Static capture from the completed six-page Power BI report (2015-01-02 to 2026-11-30). Open View Case Study to explore all six dashboard pages and technical implementation.',
        },
      },
      {
        id: `proj-${cse.id}`,
        accent: 'indigo',
        eager: false,
        category: cse.subtitle,
        title: cse.title,
        description: cse.description,
        findings: [
          'Directional Brier score improved 22.6% (0.248 → 0.192) via expanding 5-fold walk-forward validation.',
          'GARCH(1,1) conditional variance under Student-t innovations captures volatility clustering without look-ahead bias.',
        ],
        techStack: cse.techStack,
        primaryActionLabel: 'View Methodology',
        primaryActionType: 'methodology',
        repoUrl: null,
        onPrimaryAction: () => onOpenProject(cse),
        image: {
          preview: `${BASE}cse_volatility_methodology.svg`,
          full: `${BASE}cse_volatility_methodology.svg`,
          width: 1440,
          height: 807,
          alt: 'CSE Volatility Dynamics GARCH(1,1) mathematical formulation and 4-step walk-forward XGBoost pipeline',
          caption: 'Mathematical Formulation & Methodology',
          title: cse.title,
          summary:
            'GARCH(1,1) Student-t conditional variance equation and documented 4-step expanding-window walk-forward XGBoost pipeline.',
        },
      },
      {
        id: `proj-${churn.id}`,
        accent: 'emerald',
        eager: false,
        category: churn.subtitle,
        title: churn.title,
        description: churn.description,
        findings: [
          'Achieved 0.88 ROC-AUC and 0.74 PR-AUC using stratified 5-fold CV with in-fold SMOTE-Tomek resampling.',
          'TreeSHAP additive attribution decodes individual churn drivers for non-technical business stakeholders.',
        ],
        techStack: churn.techStack,
        primaryActionLabel: 'View Methodology',
        primaryActionType: 'methodology',
        repoUrl: null,
        onPrimaryAction: () => onOpenProject(churn),
        image: {
          preview: `${BASE}customer_churn_methodology.svg`,
          full: `${BASE}customer_churn_methodology.svg`,
          width: 1440,
          height: 807,
          alt: 'Enterprise Customer Churn Shapley value formulation and 4-step LightGBM TreeSHAP pipeline',
          caption: 'Mathematical Formulation & Methodology',
          title: churn.title,
          summary:
            'Exact Shapley attribution formulation and documented 4-step SQL feature engineering, SMOTE-Tomek, LightGBM, and TreeSHAP pipeline.',
        },
      },
      {
        id: `proj-${yieldOpt.id}`,
        accent: 'sky',
        eager: false,
        category: yieldOpt.subtitle,
        title: yieldOpt.title,
        description: yieldOpt.description,
        findings: [
          'Modeled an 8.5% reduction in production waste via capacity-constrained Simplex LP resource reallocation.',
          'Dual shadow prices rank binding capacity limits alongside automated Shewhart SPC anomaly charts.',
        ],
        techStack: yieldOpt.techStack,
        primaryActionLabel: 'View Methodology',
        primaryActionType: 'methodology',
        repoUrl: null,
        onPrimaryAction: () => onOpenProject(yieldOpt),
        image: {
          preview: `${BASE}yield_optimization_methodology.svg`,
          full: `${BASE}yield_optimization_methodology.svg`,
          width: 1440,
          height: 807,
          alt: 'Industrial Process Yield Optimization linear programming formulation and 4-step Simplex SPC pipeline',
          caption: 'Mathematical Formulation & Methodology',
          title: yieldOpt.title,
          summary:
            'Primal linear programming formulation, strong duality relationship, and documented 4-step Simplex optimization and Shewhart SPC workflow.',
        },
      },
    ];
  }, [onOpenProject, onOpenQuantfin, onOpenPotatoPolicy]);

  const lightboxItems = useMemo(
    () =>
      unifiedProjects.map((p) => ({
        title: p.image.title,
        label: p.category,
        full: p.image.full,
        width: p.image.width,
        height: p.image.height,
        summary: p.image.summary,
      })),
    [unifiedProjects],
  );

  return (
    <div className="space-y-8 py-4">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Selected Work</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">Projects</h1>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl">
          Interactive dashboards and case studies in quantitative finance, explainable machine learning and operations research.
        </p>
      </div>

      {/* Vertically Stacked Full-Width Horizontal Cards (Equal Visual Weight) */}
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        {unifiedProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            onPrimaryAction={project.onPrimaryAction}
            onEnlargeImage={() => setLightboxIndex(idx)}
          />
        ))}
      </motion.div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
