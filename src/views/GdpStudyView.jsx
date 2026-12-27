import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, ExternalLink, FileText } from 'lucide-react';
import { gdpStudy } from '../data/gdpStudyData';
import { GithubIcon } from '../components/ui/SocialIcons';

const panel = 'rounded-2xl border border-slate-800 bg-slate-900/60';
const secondaryButton =
  'px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/70 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition inline-flex items-center gap-2';

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-1.5">
      <span className="text-[0.6875rem] font-mono uppercase tracking-widest text-emerald-300 font-semibold block">{eyebrow}</span>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{title}</h2>
      {description && <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">{description}</p>}
    </div>
  );
}

function DataTable({ caption, columns, rows }) {
  return (
    <div className={`${panel} overflow-x-auto`} tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[35rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
            {columns.map((column) => (
              <th key={column} scope="col" className="py-3 px-5 font-semibold">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70">
          {rows.map(([heading, ...cells]) => (
            <tr key={heading} className="align-top">
              <th scope="row" className="py-3 px-5 font-semibold text-slate-100">{heading}</th>
              {cells.map((cell, index) => (
                <td key={columns[index + 1]} className="py-3 px-5 text-slate-300">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GdpStudyView({ onBack }) {
  const { publication } = gdpStudy;

  return (
    <article className="space-y-14 py-4">
      <header className="space-y-6">
        <button type="button" onClick={onBack} className={secondaryButton}>
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </button>

        <div className="rounded-2xl border border-emerald-500/25 bg-slate-900/70 overflow-hidden">
          <div aria-hidden="true" className="h-[2px] w-full bg-gradient-to-r from-emerald-400/90 via-teal-400/60 to-slate-700/40" />
          <div className="p-6 sm:p-8 lg:p-10 space-y-6">
            <p className="text-[0.6875rem] font-mono uppercase tracking-widest font-semibold text-emerald-300">{gdpStudy.category}</p>
            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">{gdpStudy.title}</h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">{gdpStudy.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={gdpStudy.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" /> GitHub Repository
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a href={gdpStudy.reportUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                <BookOpen className="w-4 h-4" /> Report (PDF)
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-6">
        <SectionHeading eyebrow="01 · Publication" title="Published in Symposium Proceedings" />
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/[0.06] p-5 sm:p-6 flex items-start gap-4">
          <FileText className="w-5 h-5 mt-0.5 text-emerald-300 shrink-0" aria-hidden="true" />
          <div className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <p className="font-semibold text-slate-100">{publication.title}</p>
            <p>{publication.authors}</p>
            <p>Supervisor: {publication.supervisor}</p>
            <p>Abstract in <cite>{publication.venue}</cite></p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="02 · Method" title="From Raw Data to a Smaller Model" />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gdpStudy.steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-2">
              <span className="text-xs font-mono text-emerald-300" aria-hidden="true">{index + 1}</span>
              <h3 className="text-sm font-semibold text-slate-100">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="03 · Results"
          title="Three Indicators Do Most of the Work"
          description="The reduced model gives up 1.7 percentage points of explained variance and uses two fewer predictors."
        />
        <DataTable
          caption="Model comparison"
          columns={['Model', 'Predictors', 'R²', 'Adjusted R²', 'Predicted R²']}
          rows={gdpStudy.models.map((m) => [m.name, m.predictors, m.r2, m.adjusted, m.predicted])}
        />
        <img
          src={gdpStudy.previewImage}
          width="1440"
          height="807"
          loading="lazy"
          alt="Line chart of Sri Lanka's GDP per capita from 1970 to 2023 against values fitted by the reduced model. The fitted line follows the long-run rise but differs for several years at a time."
          className="w-full h-auto rounded-2xl border border-slate-800"
        />
        <DataTable
          caption="Reduced model coefficients"
          columns={['Indicator (% of GDP)', 'Published coefficient (log10)', 'Natural-log coefficient', 'GDP per capita when the indicator is higher']}
          rows={gdpStudy.coefficients.map((c) => [c.name, c.published, c.natural, c.direction])}
        />
        <p className="text-sm text-slate-400">All three have p &lt; 0.001. Each result holds the other two indicators constant.</p>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="04 · Limitations" title="What the Model Cannot Show" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gdpStudy.limitations.map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-2">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" /> {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="05 · Resources" title="Report, Data and Code" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gdpStudy.resources.map((res) => (
            <a
              key={res.title}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/45 hover:bg-slate-900 p-4 flex flex-col gap-2 transition-colors"
            >
              <span className="text-sm font-bold text-slate-100">{res.title}</span>
              <span className="text-xs text-slate-400 leading-relaxed flex-1">{res.description}</span>
              <span className="text-[0.6875rem] font-mono text-emerald-300 inline-flex items-center gap-1 pt-1">
                {res.label} <ArrowRight className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
