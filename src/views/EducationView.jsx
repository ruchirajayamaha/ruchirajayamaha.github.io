import { motion } from 'framer-motion';
import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { useMotionVariants } from '../lib/motion';

export default function EducationView({ onNavigate }) {
  const { cardContainerVariants, cardItemVariants } = useMotionVariants();

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Academic Background</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">Education</h1>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('certificates')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition self-start sm:self-auto"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>View Verified Certificates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative border-l border-slate-800 ml-3 pl-8 space-y-8"
      >
        {educationData.map((edu) => (
          <motion.div
            key={edu.id}
            variants={cardItemVariants}
            className="relative group"
          >
            <div className="absolute -left-[2.4375rem] top-4 w-3.5 h-3.5 rounded-full bg-indigo-500 border-4 border-slate-950 group-hover:scale-125 transition" />

            <div className="bg-slate-900/50 border border-slate-800/90 rounded-2xl p-5 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 space-y-3 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center border border-slate-700/60 shadow-md shrink-0 overflow-hidden">
                  {edu.logo ? (
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="font-mono text-xs font-bold text-indigo-400">EDU</span>
                  )}
                </div>
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wide">
                      {edu.period}
                    </span>
                    {edu.results && (
                      <div className="flex flex-wrap gap-2">
                        {edu.results.map((result) => (
                          <span
                            key={result}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-semibold text-emerald-300 whitespace-nowrap"
                          >
                            {result}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">{edu.degree}</h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-300 flex items-center gap-1.5 pt-0.5">
                    <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" /> {edu.institution}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-400 pt-2 leading-relaxed max-w-3xl border-t border-slate-800/60">
                {edu.focus}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
