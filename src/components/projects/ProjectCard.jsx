import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ExternalLink, Maximize2 } from 'lucide-react';
import { useMotionVariants } from '../../lib/motion';
import { GithubIcon } from '../ui/SocialIcons';

const ACCENT_STYLES = {
  cyan: {
    hairline: 'from-cyan-400/75 via-teal-400/50 to-slate-700/20',
    category: 'text-cyan-300',
    hoverBorder: 'hover:border-cyan-400/45',
    primaryBtn: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold',
    metricText: 'text-cyan-200',
    imgHover: 'hover:border-cyan-400/50',
  },
  indigo: {
    hairline: 'from-indigo-400/75 via-violet-400/50 to-slate-700/20',
    category: 'text-indigo-300',
    hoverBorder: 'hover:border-indigo-400/45',
    primaryBtn: 'bg-indigo-600 hover:bg-indigo-500 text-white font-semibold',
    metricText: 'text-indigo-200',
    imgHover: 'hover:border-indigo-400/50',
  },
  amber: {
    hairline: 'from-amber-400/75 via-orange-400/50 to-slate-700/20',
    category: 'text-amber-300',
    hoverBorder: 'hover:border-amber-400/45',
    primaryBtn: 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold',
    metricText: 'text-amber-200',
    imgHover: 'hover:border-amber-400/50',
  },
  emerald: {
    hairline: 'from-emerald-400/75 via-teal-400/50 to-slate-700/20',
    category: 'text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/45',
    primaryBtn: 'bg-emerald-700 hover:bg-emerald-600 text-white font-semibold',
    metricText: 'text-emerald-200',
    imgHover: 'hover:border-emerald-400/50',
  },
  sky: {
    hairline: 'from-sky-400/75 via-indigo-400/50 to-slate-700/20',
    category: 'text-sky-300',
    hoverBorder: 'hover:border-sky-400/45',
    primaryBtn: 'bg-sky-700 hover:bg-sky-600 text-white font-semibold',
    metricText: 'text-sky-200',
    imgHover: 'hover:border-sky-400/50',
  },
};

export default function ProjectCard({ project, onPrimaryAction, onEnlargeImage }) {
  const { cardItemVariants, cardHover } = useMotionVariants();
  const styles = ACCENT_STYLES[project.accent] ?? ACCENT_STYLES.indigo;
  const ActionIcon = project.primaryActionType === 'case-study' ? ArrowRight : BookOpen;

  return (
    <motion.article
      variants={cardItemVariants}
      whileHover={cardHover}
      className={`rounded-2xl border border-slate-800/90 bg-slate-900/75 overflow-hidden ${styles.hoverBorder} hover:shadow-2xl hover:shadow-black/40 transition-colors transition-shadow duration-300`}
    >
      <div aria-hidden="true" className={`h-[2px] w-full bg-gradient-to-r ${styles.hairline}`} />

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        {/* LEFT SIDE: Uniform Project Details */}
        <div className="lg:col-span-6 space-y-4 min-w-0 flex flex-col">
          <div className="space-y-1.5">
            <p className={`text-[0.6875rem] font-mono uppercase tracking-widest font-semibold ${styles.category}`}>
              {project.category}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-[1.625rem] font-bold tracking-tight text-white leading-snug">
              {project.title}
            </h2>
          </div>

          <p className="text-sm sm:text-[0.9375rem] text-slate-300/95 leading-relaxed">
            {project.description}
          </p>

          {/* Key Analytical Findings / Measurable Results */}
          <div className="rounded-xl bg-slate-950/80 border border-slate-800/90 p-3.5 space-y-1.5">
            <span className="text-[0.625rem] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
              Key Results & Findings
            </span>
            <ul className="space-y-1 text-xs sm:text-[0.8125rem] leading-relaxed">
              {project.findings.map((finding) => (
                <li key={finding} className="flex items-start gap-2 text-slate-200">
                  <span className={`mt-[0.4375rem] h-1.5 w-1.5 rounded-full shrink-0 ${styles.metricText} bg-current`} aria-hidden="true" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[0.6875rem] font-mono px-2.5 py-1 rounded-md bg-slate-800/75 text-slate-200 border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.primaryUrl ? (
              <a
                href={project.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-sm transition-colors duration-200 inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 font-bold text-slate-950"
              >
                {project.primaryActionLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onPrimaryAction}
                className={`px-4 py-2.5 rounded-xl text-sm transition-colors duration-200 inline-flex items-center gap-2 ${styles.primaryBtn}`}
              >
                {project.primaryActionLabel}
                <ActionIcon className="w-4 h-4" />
              </button>
            )}

            {project.reportUrl && (
              <a
                href={project.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl border border-slate-700/90 bg-slate-950/75 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" /> Report (PDF)
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl border border-slate-700/90 bg-slate-950/75 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" /> {project.reportUrl ? 'GitHub' : 'GitHub Repository'}
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Consistent 1440×807 Visual Panel with Click-to-Enlarge */}
        <div className="lg:col-span-6 min-w-0">
          <button
            type="button"
            onClick={onEnlargeImage}
            className={`block w-full text-left rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-xl shadow-black/45 ${styles.imgHover} transition-colors cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400`}
            aria-label={`Enlarge visual for ${project.title}`}
          >
            <div className="aspect-[1440/807] w-full overflow-hidden bg-slate-950">
              <img
                src={project.image.preview}
                srcSet={project.image.srcSet}
                sizes={project.image.srcSet ? '(max-width: 1024px) 100vw, 560px' : undefined}
                width={project.image.width}
                height={project.image.height}
                loading={project.eager ? 'eager' : 'lazy'}
                decoding="async"
                alt={project.image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </button>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="text-[0.6875rem] font-mono text-slate-400 truncate">
              {project.image.caption}
            </p>
            <button
              type="button"
              onClick={onEnlargeImage}
              className="inline-flex items-center gap-1 text-[0.6875rem] font-mono text-slate-300 hover:text-white shrink-0 transition"
              aria-label={`Enlarge preview of ${project.title}`}
            >
              <Maximize2 className="w-3 h-3" /> Enlarge
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
