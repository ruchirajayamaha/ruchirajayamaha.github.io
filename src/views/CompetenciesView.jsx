import { motion } from 'framer-motion';
import { BarChart3, Binary, BrainCircuit, Code2, Database, LineChart, Network, Sigma } from 'lucide-react';
import { coreTools, skillsData } from '../data/portfolioData';
import { useMotionVariants } from '../lib/motion';

const groupStyles = {
  statistics: { Icon: Sigma, color: 'text-indigo-400' },
  finance: { Icon: LineChart, color: 'text-emerald-400' },
  'machine-learning': { Icon: BrainCircuit, color: 'text-sky-400' },
  'deep-learning': { Icon: Network, color: 'text-violet-400' },
  programming: { Icon: Code2, color: 'text-sky-400' },
  databases: { Icon: Database, color: 'text-emerald-400' },
  visualization: { Icon: BarChart3, color: 'text-amber-400' },
  mathematics: { Icon: Binary, color: 'text-indigo-400' },
};

export default function CompetenciesView() {
  const { cardContainerVariants, cardItemVariants, cardHover } = useMotionVariants();

  return (
    <div className="space-y-8 py-4">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">What I Work With</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">Core Competencies</h1>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl leading-relaxed">
          Statistics, mathematics and finance, combined with the programming, database and reporting tools to put them to use.
        </p>
      </div>

      <section
        aria-labelledby="core-tools-title"
        className="bg-slate-900/60 border border-indigo-500/30 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
      >
        <h2 id="core-tools-title" className="font-semibold text-slate-100 shrink-0">Main tools</h2>
        <ul className="flex flex-wrap gap-2.5">
          {coreTools.map((tool) => (
            <li
              key={tool}
              className="px-4 py-1.5 rounded-xl text-sm font-semibold bg-indigo-500/10 text-indigo-200 border border-indigo-500/30"
            >
              {tool}
            </li>
          ))}
        </ul>
      </section>

      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skillsData.map((group) => {
          const { Icon, color } = groupStyles[group.id];
          return (
            <motion.section
              key={group.id}
              aria-labelledby={`skills-${group.id}`}
              variants={cardItemVariants}
              whileHover={cardHover}
              className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-colors transition-shadow duration-300 space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 shrink-0">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <h2 id={`skills-${group.id}`} className="font-semibold text-slate-100">{group.category}</h2>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{group.summary}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-950/90 text-slate-300 border border-slate-800/80"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.section>
          );
        })}
      </motion.div>
    </div>
  );
}
