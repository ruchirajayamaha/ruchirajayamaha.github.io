import { AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, BookOpen, ExternalLink, Layers } from 'lucide-react';
import { potatoPolicy } from '../data/potatoPolicyData';
import { GithubIcon } from '../components/ui/SocialIcons';

const sectionJumpLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'method', label: 'How It Fits Together' },
  { id: 'supply', label: 'Study A: Supply' },
  { id: 'prices', label: 'Study B: Prices' },
  { id: 'policy', label: 'Study C: Policy' },
  { id: 'meaning', label: 'What It Means' },
  { id: 'limitations', label: 'Limitations' },
  { id: 'resources', label: 'Resources' },
];

const LEVY_AXIS = { min: 25, max: 37.5, ticks: [25, 27.5, 30, 32.5, 35, 37.5] };
const levyPosition = (value) => ((value - LEVY_AXIS.min) / (LEVY_AXIS.max - LEVY_AXIS.min)) * 100;
const MAE_AXIS_MAX = 4000;

const panel = 'rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6';

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-1.5">
      <span className="text-[0.6875rem] font-mono uppercase tracking-widest text-amber-300 font-semibold block">{eyebrow}</span>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{title}</h2>
      {description && <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">{description}</p>}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ForecastErrorChart() {
  const [best, benchmark] = potatoPolicy.forecastErrors;
  return (
    <figure className={`${panel} space-y-5`}>
      <figcaption className="space-y-1">
        <h3 className="text-base font-bold text-slate-100">Average forecast error for total production</h3>
        <p className="text-xs text-slate-400">Mean absolute error in metric tons (MT), averaged over horizons of 1 to 12 months. Lower is better.</p>
      </figcaption>
      <div
        role="img"
        aria-label={`Bar chart of mean absolute error. ${best.model}: about ${best.mae.toLocaleString('en-US')} metric tons. ${benchmark.model}: about ${benchmark.mae.toLocaleString('en-US')} metric tons.`}
        className="space-y-5"
      >
        {potatoPolicy.forecastErrors.map((row) => (
          <div key={row.model} className="space-y-1.5">
            <p className="text-sm text-slate-200 font-semibold">
              {row.model} <span className="block sm:inline text-xs font-normal text-slate-400">{row.detail}</span>
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1 min-w-0 border-l border-slate-600">
                <div
                  className={`h-6 rounded-r ${row.highlight ? 'bg-amber-400' : 'bg-slate-500'}`}
                  style={{ width: `${(row.mae / MAE_AXIS_MAX) * 100}%` }}
                />
              </div>
              <span className="w-20 shrink-0 text-right text-sm font-mono font-semibold text-white">{row.mae.toLocaleString('en-US')} MT</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">
        The lower average does not prove that one method is better. After allowing for the number of comparisons, the ranking alone does not establish that.
      </p>
    </figure>
  );
}

function LevyChart() {
  const description = potatoPolicy.levyResults.map((row) => `${row.rule}: ${row.value}`).join('. ');
  return (
    <figure className={`${panel} space-y-5`}>
      <figcaption className="space-y-1">
        <h3 className="text-base font-bold text-slate-100">Simulated levy by scenario and decision rule</h3>
        <p className="text-xs text-slate-400">Real LKR per kg, adjusted for inflation (price index 2021 = 100). The scale starts at 25.</p>
      </figcaption>
      <div role="img" aria-label={`Range chart of simulated levies in real LKR per kg. ${description}.`}>
        <div className="space-y-5">
          {potatoPolicy.levyResults.map((row) => {
            const left = levyPosition(row.low);
            const width = levyPosition(row.high) - left;
            return (
              <div key={row.rule} className="space-y-2">
                <p className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-slate-200">{row.rule}</span>
                  <span className="font-mono font-semibold text-white shrink-0">{row.value}</span>
                </p>
                <div className="relative h-4 mx-2">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-slate-700" />
                  {width > 0 ? (
                    <span
                      className="absolute top-0 h-4 rounded-full bg-amber-400"
                      style={{ left: `calc(${left}% - 8px)`, width: `calc(${width}% + 16px)` }}
                    />
                  ) : (
                    <span className="absolute top-0 h-4 w-4 -ml-2 rounded-full bg-amber-400" style={{ left: `${left}%` }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="relative h-5 mx-2 mt-3 border-t border-slate-600">
          {LEVY_AXIS.ticks.map((tick) => (
            <span
              key={tick}
              className="absolute top-1.5 -translate-x-1/2 text-[0.6875rem] font-mono text-slate-400"
              style={{ left: `${levyPosition(tick)}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function PotatoPolicyCaseStudyView({ onBack }) {
  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="space-y-14 py-4">
      <header className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/70 hover:border-slate-600 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </button>
          <span className="text-[0.6875rem] font-mono text-slate-400 break-all">Case Study · ruchirajayamaha.me/#projects/{potatoPolicy.slug}</span>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-slate-900/70 overflow-hidden">
          <div aria-hidden="true" className="h-[2px] w-full bg-gradient-to-r from-amber-400/90 via-orange-400/60 to-emerald-500/40" />
          <div className="p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-mono uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
                <Layers className="w-3.5 h-3.5" /> Case Study
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-400">{potatoPolicy.category}</span>
            </div>

            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">{potatoPolicy.title}</h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">{potatoPolicy.summary}</p>
              <p className="text-xs text-slate-400 pt-1">University of Ruhuna case study by J.M.D.R.L. Jayamaha</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={potatoPolicy.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" /> GitHub Repository
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={potatoPolicy.thesisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/70 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" /> Thesis (PDF)
              </a>
              <button
                type="button"
                onClick={() => jumpTo('policy')}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/70 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition"
              >
                Jump to Policy Results
              </button>
            </div>

            <nav aria-label="Case study sections" className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
              {sectionJumpLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className="px-2.5 py-1 rounded-lg text-[0.6875rem] font-mono text-slate-300 hover:text-amber-200 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 transition"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <section id="overview" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="01 · Overview"
          title="One Levy, Three Competing Goals"
          description="Sri Lanka taxes imported potatoes with a Special Commodity Levy, charged per kilogram. A higher levy can protect local farmers, but it can also raise consumer prices and shrink the imports that generate revenue. An import quota is an alternative tool."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {potatoPolicy.goals.map((item) => (
            <div key={item.who} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-2">
              <h3 className="text-[0.6875rem] font-mono uppercase tracking-wider text-amber-300 font-semibold">{item.who}</h3>
              <p className="text-sm font-semibold text-slate-100 leading-snug">{item.goal}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.target}</p>
            </div>
          ))}
        </div>
        <div className={`${panel} space-y-3`}>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">My Contribution</h3>
          <BulletList items={potatoPolicy.contribution} />
        </div>
      </section>

      <section id="method" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="02 · How It Fits Together"
          title="Two Studies Feed One Policy Model"
          description="Studies A and B are separate pieces of evidence. Study C combines them with a published demand estimate."
        />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {potatoPolicy.studies.slice(0, 2).map((study) => (
              <StudyBox key={study.key} study={study} />
            ))}
          </div>
          <div className="flex justify-center text-amber-300" aria-hidden="true">
            <ArrowRight className="hidden lg:block w-7 h-7" />
            <ArrowDown className="lg:hidden w-7 h-7" />
          </div>
          <StudyBox study={potatoPolicy.studies[2]} emphasis />
        </div>
      </section>

      <section id="supply" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="03 · Study A"
          title="Forecasting the Harvest"
          description="Monthly production in Nuwara Eliya and Badulla, November 2006 to May 2018."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              I compared two seasonal benchmarks with a standard “airline” SARIMA model and direct gradient boosting, which fits one model for each horizon. Every model forecast the same months from 56 starting points, 1 to 12 months ahead, using only earlier data.
            </p>
            <p>
              For total production, the same-month mean had the lowest average error among these four models. In this comparison, the more complex methods did not improve on a simple seasonal average.
            </p>
            <p>
              Two checks were added after the main results were known. One selected a SARIMA model using only the first 72 months. The other used exponential smoothing. They test how sensitive the comparison is and do not replace the main models.
            </p>
          </div>
          <ForecastErrorChart />
        </div>
      </section>

      <section id="prices" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="04 · Study B"
          title="How Local and Imported Prices Move Together"
          description="Monthly retail prices and import quantities, June 2018 to November 2024."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-2 flex flex-col justify-center">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Levels model</p>
            <p className="text-4xl font-extrabold font-mono tracking-tight text-white">≈ 0.27%</p>
            <p className="text-sm text-slate-300 leading-relaxed">higher local retail price, on average, when the imported retail price was 1% higher</p>
          </div>
          <div className="lg:col-span-7 space-y-4 text-sm text-slate-300 leading-relaxed self-center">
            <p>
              This is an association, not proof that import prices cause the change. Exchange rates, shortages and policy responses can move both prices at once, and the levy was too weak a statistical instrument to separate these effects.
            </p>
            <p>
              The production series ends in May 2018, one month before the price sample begins. Local supply is therefore not observed alongside these prices. The main price sample also leaves out April 2020 to April 2021, when records are incomplete.
            </p>
          </div>
        </div>
      </section>

      <section id="policy" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="05 · Study C"
          title="Comparing Levies and Quotas"
          description="A calibrated market model finds the prices and quantities for each candidate levy and quota. Goal programming then measures how far each policy falls short of the three targets."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          <LevyChart />
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              The three goals have near-equal weights of 0.33, 0.33 and 0.34. These are my starting assumption, not measured public preferences.
            </p>
            <p>
              The harvest is uncertain, so the scenarios use Study A’s one-month forecast errors. The 10th percentile represents a poor harvest and the 90th a glut. World-price scenarios vary the landed cost of imports in a similar way.
            </p>
            <p>
              The three results answer different questions. Two assume the month’s conditions are known. The third looks for one fixed levy that holds up reasonably well across seven scenarios. None is a universal best rate.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-x-auto" tabIndex={0} role="region" aria-label="Decision rules and simulated levies">
          <table className="w-full min-w-[35rem] text-left text-sm">
            <caption className="sr-only">Decision rules and simulated levies in real LKR per kg</caption>
            <thead>
              <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
                <th scope="col" className="py-3 px-5 font-semibold">Case</th>
                <th scope="col" className="py-3 px-5 font-semibold">Question it answers</th>
                <th scope="col" className="py-3 px-5 font-semibold">Levy (real LKR/kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {potatoPolicy.levyResults.map((row) => (
                <tr key={row.rule} className="align-top">
                  <th scope="row" className="py-3 px-5 font-semibold text-slate-100">{row.rule}</th>
                  <td className="py-3 px-5 text-slate-300 leading-relaxed">{row.asks}</td>
                  <td className="py-3 px-5">
                    <span className="block font-mono font-semibold text-white">{row.value}</span>
                    <span className="block text-xs text-slate-400 leading-relaxed">{row.note}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="meaning" className="scroll-mt-24 space-y-6">
        <SectionHeading eyebrow="06 · What It Means" title="Lessons for Decision-Making" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {potatoPolicy.implications.map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/55 p-5 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-100">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="limitations" className="scroll-mt-24 space-y-6">
        <SectionHeading eyebrow="07 · Limitations" title="How Far the Results Can Be Trusted" />
        <div className="rounded-2xl border border-amber-500/20 bg-slate-900/60 p-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Read the results with these limits
          </h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-sm">
            {potatoPolicy.limitations.map((item) => (
              <div key={item.title} className="space-y-1">
                <dt className="font-semibold text-slate-100">{item.title}</dt>
                <dd className="text-slate-300 leading-relaxed">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="resources" className="scroll-mt-24 space-y-6">
        <SectionHeading
          eyebrow="08 · Project Resources"
          title="Thesis, Code and Documentation"
          description="The repository holds the code, tests and documentation. The study data are not published. Exact reproduction of the results needs all nine matching input files."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {potatoPolicy.resources.map((res) => (
            <a
              key={res.title}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/60 hover:border-amber-500/45 hover:bg-slate-900 p-4 flex flex-col gap-2 transition-colors group"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-100 group-hover:text-amber-200 transition">{res.title}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 shrink-0" />
              </span>
              <span className="text-xs text-slate-400 leading-relaxed flex-1">{res.description}</span>
              <span className="text-[0.6875rem] font-mono text-amber-300 inline-flex items-center gap-1 pt-1">
                {res.label} <ArrowRight className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-sm font-medium transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Projects
        </button>
        <a
          href={potatoPolicy.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"
        >
          <GithubIcon className="w-4 h-4" /> Open the Repository on GitHub
        </a>
      </div>
    </article>
  );
}

function StudyBox({ study, emphasis = false }) {
  return (
    <div className={`rounded-2xl border p-5 space-y-2 ${emphasis ? 'border-amber-400/50 bg-amber-400/[0.06]' : 'border-slate-800 bg-slate-900/60'}`}>
      <h3 className="text-base font-bold text-slate-100">
        <span className="font-mono text-amber-300">Study {study.key}</span> · {study.name}
      </h3>
      <p className="text-sm text-slate-300 leading-relaxed">{study.question}</p>
      <p className="text-xs text-slate-400 leading-relaxed">{study.passes}</p>
    </div>
  );
}
