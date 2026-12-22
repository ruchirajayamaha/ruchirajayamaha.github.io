import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { quantfin360 } from '../data/quantfin360Data';
import DashboardGallery, { ImageLightbox } from '../components/projects/DashboardGallery';
import { GithubIcon } from '../components/ui/SocialIcons';

const sectionJumpLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'dashboards', label: 'Dashboards' },
  { id: 'findings', label: 'Key Findings' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'behind-the-dashboard', label: 'Behind the Dashboard' },
  { id: 'validation', label: 'Validation' },
  { id: 'resources', label: 'Resources' },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-1.5">
      <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-semibold block">
        {eyebrow}
      </span>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{title}</h2>
      {description && <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">{description}</p>}
    </div>
  );
}

export default function QuantfinCaseStudyView({ onBack }) {
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const [diagramLightbox, setDiagramLightbox] = useState(null);
  const [evidenceLightbox, setEvidenceLightbox] = useState(null);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="space-y-14 py-4">
      {/* Top Breadcrumb + Hero Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/70 hover:border-slate-600 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </button>

          <span className="text-[11px] font-mono text-slate-400">
            Case Study · ruchirajayamaha.me/#projects/quantfin-360
          </span>
        </div>

        <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/70 overflow-hidden">
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-cyan-400/90 via-teal-400/70 to-indigo-500/40"
          />
          <div className="p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 text-cyan-300 font-semibold">
                <Layers className="w-3.5 h-3.5" /> Power BI Dashboard Case Study
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-400">{quantfin360.category}</span>
            </div>

            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {quantfin360.title}
              </h1>
              <p className="text-base sm:text-lg font-medium text-teal-300/95">
                {quantfin360.subtitle}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
                {quantfin360.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={quantfin360.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" /> View GitHub Repository
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => jumpTo('dashboards')}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/70 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition"
              >
                Jump to Dashboards
              </button>
            </div>

            {/* Section Jump Pills */}
            <nav aria-label="Case study sections" className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
              {sectionJumpLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-slate-300 hover:text-cyan-200 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 transition"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* 1. Project Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="01 · Project Overview"
          title="Scope, Dataset & Research Questions"
          description={quantfin360.overview.purpose}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quantfin360.overview.scopeStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-1"
            >
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">{stat.label}</p>
              <p className="text-xl font-bold font-mono text-cyan-300">{stat.value}</p>
              <p className="text-xs text-slate-400 leading-snug">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/55 p-6 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              Core Research Questions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {quantfin360.overview.researchQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/55 p-6 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              Nine-ETF Universe (USD, Total Return)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono">
                    <th className="py-1.5 pr-3">Ticker</th>
                    <th className="py-1.5 pr-3">Asset Class</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {quantfin360.overview.universe.map((etf) => (
                    <tr key={etf.ticker}>
                      <td className="py-1.5 pr-3 font-mono font-semibold text-cyan-300">{etf.ticker}</td>
                      <td className="py-1.5 pr-3 text-slate-300">{etf.assetClass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Problem */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="02 · Business Problem"
          title="Why Portfolio Analytics Requires More Than Return Charts"
          description="Investment teams and business stakeholders face recurring decision risks when historical reporting ignores variance concentration, transaction costs, and model calibration."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quantfin360.businessProblem.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-800 bg-slate-900/55 p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-slate-100">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Dashboard Showcase */}
      <section id="dashboards" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="03 · Dashboard Showcase"
          title="Six-Page Power BI Report Preview"
          description="Inspect each report page interactively below. Select any tab or thumbnail, step forward and backward, or open the high-resolution fullscreen viewer."
        />
        <DashboardGallery dashboards={quantfin360.dashboards} />
      </section>

      {/* 4. Key Analytical Findings */}
      <section id="findings" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="04 · Key Analytical Findings"
          title="Evidence Verified Against the Repository"
          description="Four empirical findings from the validated pipeline. Past results do not predict future returns, and nothing here is investment advice."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {quantfin360.findings.map((finding) => (
            <div
              key={finding.headline}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col gap-3"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                {finding.tag}
              </span>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                  {finding.metric}
                </span>
                <span className="text-xs font-mono text-teal-300/90">{finding.unit}</span>
              </div>
              <h3 className="text-base font-bold text-slate-100">{finding.headline}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{finding.detail}</p>
              <p className="text-xs text-slate-400 leading-relaxed mt-auto pt-3 border-t border-slate-800/80">
                <span className="text-slate-200 font-semibold">Why it matters:</span> {finding.whyItMatters}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Technical Implementation */}
      <section id="architecture" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="05 · Technical Implementation"
          title="End-to-End Pipeline & Semantic Architecture"
          description="Data flows strictly forward from immutable source snapshots to a constraint-enforced DuckDB warehouse, contract-tested CSV exports, Power Query transformations, and a validated DAX semantic layer."
        />

        {/* Compact Responsive Flow Strip */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quantfin360.pipelineSteps.map((step, i) => (
            <li
              key={step.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-1"
            >
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                Stage 0{i + 1}
              </span>
              <p className="text-sm font-bold text-slate-100">{step.label}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>

        {/* Vector Architecture Diagrams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {quantfin360.diagrams.map((diag, idx) => (
            <figure
              key={diag.id}
              className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden flex flex-col hover:border-cyan-500/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => setDiagramLightbox(idx)}
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                aria-label={`Enlarge ${diag.title}`}
              >
                <img
                  src={diag.src}
                  width={diag.width}
                  height={diag.height}
                  loading="lazy"
                  alt={diag.title}
                  className="w-full h-auto block"
                />
              </button>
              <figcaption className="p-4 border-t border-slate-800/80 flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <span className="text-xs font-bold text-slate-100 block">{diag.title}</span>
                  <span className="text-xs text-slate-400 leading-relaxed block">{diag.caption}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDiagramLightbox(idx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-200 hover:text-cyan-200 transition shrink-0"
                  aria-label={`Open ${diag.title} fullscreen`}
                >
                  <Maximize2 className="w-3 h-3" /> Enlarge
                </button>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Concise Technical Highlights */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-6 space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
            Implementation Highlights
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-slate-300 leading-relaxed">
            {quantfin360.technicalHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-teal-400 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Behind the Dashboard (Expandable Technical Evidence) */}
      <section id="behind-the-dashboard" className="scroll-mt-24 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="06 · Behind the Dashboard"
            title="Power Query, Star Schema, DAX & Interactivity"
            description="Authentic captures from Power BI Desktop illustrating the ETL layer, semantic model relationships, DAX code, hover tooltips, and drill-through navigation."
          />
          <button
            type="button"
            onClick={() => setEvidenceOpen((prev) => !prev)}
            aria-expanded={evidenceOpen}
            aria-controls="behind-dashboard-grid"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-200 transition shrink-0 self-start sm:self-auto"
          >
            {evidenceOpen ? (
              <>
                Hide Technical Evidence <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Show Technical Evidence <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {evidenceOpen && (
          <div
            id="behind-dashboard-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {quantfin360.evidenceScreenshots.map((shot, idx) => (
              <figure
                key={shot.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden flex flex-col hover:border-cyan-500/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setEvidenceLightbox(idx)}
                  className="relative block w-full bg-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 group"
                  aria-label={`Inspect ${shot.title} fullscreen`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <img
                      src={shot.preview}
                      width={800}
                      height={424}
                      loading="lazy"
                      decoding="async"
                      alt={shot.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-md bg-slate-950/90 border border-slate-700 text-slate-200 group-hover:text-cyan-200 transition">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
                <figcaption className="p-4 space-y-1.5 flex-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block">
                    {shot.label}
                  </span>
                  <h3 className="text-sm font-bold text-slate-100 leading-snug">{shot.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* 7. Tools and Technologies */}
      <section className="space-y-4">
        <SectionHeading
          eyebrow="07 · Tools & Technologies"
          title="Production Stack Used in QUANTFIN 360"
        />
        <div className="flex flex-wrap gap-2">
          {quantfin360.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium bg-slate-900/75 border border-slate-800 text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 8. Validation and Limitations */}
      <section id="validation" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="08 · Validation & Limitations"
          title="Verification Controls & Honest Constraints"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-emerald-500/20 bg-slate-900/60 p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Validation Approach
            </h3>
            <dl className="space-y-3 text-sm">
              {quantfin360.validationItems.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <dt className="font-semibold text-slate-100">{item.label}</dt>
                  <dd className="text-slate-400 text-xs sm:text-sm leading-relaxed">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-slate-900/60 p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Key Limitations & Disclosures
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {quantfin360.limitations.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400/80 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Project Resources */}
      <section id="resources" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="09 · Project Resources"
          title="Verified Repository & Documentation Links"
          description="Populated .pbix files and licensed vendor datasets are intentionally excluded from public distribution; the repository provides the portable PBIP source and reproducible acquisition pipeline."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quantfin360.resources.map((res) => (
            <a
              key={res.title}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/45 hover:bg-slate-900 p-4 flex flex-col gap-2 transition-colors group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-100 group-hover:text-cyan-200 transition">
                  {res.title}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 shrink-0" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed flex-1">{res.description}</p>
              <span className="text-[11px] font-mono text-cyan-400 inline-flex items-center gap-1 pt-1">
                {res.label} <ArrowRight className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-sm font-medium transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Projects
        </button>
        <a
          href={quantfin360.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition"
        >
          <GithubIcon className="w-4 h-4" /> Open quantfin-360 on GitHub
        </a>
      </div>

      {/* Lightboxes for Diagrams & Behind-the-Dashboard Screenshots */}
      <ImageLightbox
        items={quantfin360.diagrams}
        activeIndex={diagramLightbox}
        onChangeIndex={setDiagramLightbox}
        onClose={() => setDiagramLightbox(null)}
      />
      <ImageLightbox
        items={quantfin360.evidenceScreenshots}
        activeIndex={evidenceLightbox}
        onChangeIndex={setEvidenceLightbox}
        onClose={() => setEvidenceLightbox(null)}
      />
    </article>
  );
}
