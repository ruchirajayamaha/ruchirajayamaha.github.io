import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { quantfin360 } from '../../data/quantfin360Data';
import { useMotionVariants } from '../../lib/motion';
import { GithubIcon } from '../ui/SocialIcons';

export default function FlagshipQuantfinCard({ onOpenCaseStudy }) {
  const { cardItemVariants, cardHover } = useMotionVariants();

  return (
    <motion.article
      variants={cardItemVariants}
      initial="hidden"
      animate="visible"
      whileHover={cardHover}
      className="relative rounded-2xl border border-cyan-500/25 bg-slate-900/75 overflow-hidden hover:border-cyan-400/45 hover:shadow-2xl hover:shadow-cyan-950/40 transition-colors transition-shadow duration-300 group"
    >
      {/* Subtle top cyan-to-teal accent hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-cyan-400/80 via-teal-400/60 to-indigo-500/40"
      />

      <div className="p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Overview */}
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 text-cyan-300 font-semibold">
                <Layers className="w-3.5 h-3.5" /> Flagship Project
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-400">{quantfin360.category}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-white leading-tight">
              {quantfin360.title}
            </h2>
            <p className="text-sm sm:text-base font-medium text-teal-300/90">
              {quantfin360.subtitle}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-300/95 leading-relaxed">
            {quantfin360.shortDescription}
          </p>

          {/* Concise Project Highlights */}
          <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
            {quantfin360.cardHighlights.map((item) => (
              <div
                key={item.label}
                className="px-3 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800/90"
              >
                <dt className="text-[11px] text-slate-400 leading-tight">{item.label}</dt>
                <dd className="text-base sm:text-lg font-bold font-mono text-cyan-300 mt-0.5 leading-none">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenCaseStudy}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors duration-200 shadow-lg shadow-cyan-500/15 inline-flex items-center gap-2"
            >
              Explore Case Study <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={quantfin360.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-slate-700/90 bg-slate-950/70 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" /> View GitHub Repository
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Right: Dashboard Preview */}
        <div className="lg:col-span-6 min-w-0">
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="block w-full text-left rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl shadow-black/50 hover:border-cyan-400/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label="Open QUANTFIN 360 case study from Market Intelligence preview"
          >
            <div className="relative aspect-[1440/807] w-full overflow-hidden bg-slate-950">
              <img
                src={quantfin360.previewImage}
                srcSet={`${quantfin360.previewImage} 800w, ${quantfin360.previewFullImage} 1440w`}
                sizes="(max-width: 1024px) 100vw, 560px"
                width={quantfin360.previewWidth}
                height={quantfin360.previewHeight}
                decoding="async"
                alt="QUANTFIN 360 Power BI Market Intelligence dashboard preview showing growth of $10,000, ETF rankings, correlation matrix, and macroeconomic backdrop"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
          </button>
          <p className="mt-2.5 text-[11px] font-mono text-slate-400 text-center lg:text-right">
            Dashboard preview · Market Intelligence (Power BI report, 2015–2026)
          </p>
        </div>
      </div>
    </motion.article>
  );
}
