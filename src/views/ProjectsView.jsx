import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { gdpStudy } from '../data/gdpStudyData';
import { potatoPolicy } from '../data/potatoPolicyData';
import { quantfin360 } from '../data/quantfin360Data';
import { quantResearchSuite } from '../data/quantResearchSuiteData';
import { useMotionVariants } from '../lib/motion';
import { ImageLightbox } from '../components/projects/DashboardGallery';
import ProjectCard from '../components/projects/ProjectCard';

export default function ProjectsView({ onOpenQuantfin, onOpenPotatoPolicy, onOpenGdpStudy }) {
  const { cardContainerVariants } = useMotionVariants();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const unifiedProjects = useMemo(() => {
    return [
      quantResearchSuite,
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
        id: gdpStudy.slug,
        accent: 'emerald',
        eager: false,
        category: gdpStudy.category,
        title: gdpStudy.title,
        description: gdpStudy.summary,
        findings: gdpStudy.cardFindings,
        techStack: gdpStudy.techStack,
        primaryActionLabel: 'View Case Study',
        reportUrl: gdpStudy.reportUrl,
        repoUrl: gdpStudy.repoUrl,
        onPrimaryAction: onOpenGdpStudy,
        image: {
          preview: gdpStudy.previewImage,
          full: gdpStudy.previewImage,
          width: 1440,
          height: 807,
          alt: "Line chart of Sri Lanka's GDP per capita from 1970 to 2023 against values fitted by the reduced regression model",
          caption: 'Observed and fitted GDP per capita',
          title: gdpStudy.title,
          summary: 'The three-predictor model follows the long-run rise in GDP per capita but differs for several years at a time. This is an in-sample fit, not a forecast.',
        },
      },
    ];
  }, [onOpenQuantfin, onOpenPotatoPolicy, onOpenGdpStudy]);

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
          Interactive dashboards and case studies in quantitative finance, forecasting, econometrics and operations research.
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
