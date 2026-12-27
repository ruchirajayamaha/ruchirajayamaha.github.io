import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react';

const secondaryClass = 'px-4 py-2.5 rounded-xl border border-slate-700/90 bg-slate-950/75 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2';

// Home page spotlight for the lead project; the same record also drives its card on the Projects tab.
export default function FeaturedProject({ project, onViewAll }) {
  return (
    <section
      aria-labelledby="featured-project-title"
      className="rounded-2xl border border-emerald-500/30 bg-slate-900/60 overflow-hidden shadow-xl"
    >
      <div aria-hidden="true" className="h-[2px] w-full bg-gradient-to-r from-emerald-400/80 via-teal-400/50 to-slate-700/20" />
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        <div className="lg:col-span-6 min-w-0 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Featured Project</span>
            <h2 id="featured-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              {project.title}
            </h2>
            <p className="text-sm sm:text-[0.9375rem] text-slate-300 mt-2 leading-relaxed">{project.description}</p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end p-3 rounded-xl bg-slate-950/80 border border-slate-800/90">
                <dt className="text-[0.6875rem] text-slate-400 leading-snug mt-0.5">{stat.label}</dt>
                <dd className="text-xl font-bold font-mono text-emerald-300">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-sm transition-colors duration-200 inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 font-bold text-slate-950"
            >
              {project.primaryActionLabel} <ExternalLink className="w-4 h-4" />
            </a>
            <a href={project.reportUrl} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
              <BookOpen className="w-4 h-4" /> Report (PDF)
            </a>
            <button type="button" onClick={onViewAll} className={secondaryClass}>
              All Projects <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <a
          href={project.primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="lg:col-span-6 min-w-0 block rounded-xl overflow-hidden border border-slate-700/80 hover:border-emerald-400/50 bg-slate-950 shadow-xl shadow-black/45 transition-colors"
        >
          <img
            src={project.image.preview}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            alt=""
            className="w-full h-auto block"
          />
        </a>
      </div>
    </section>
  );
}
