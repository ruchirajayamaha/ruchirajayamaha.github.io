import { ArrowRight, FlaskConical, MessageSquareText, Scale } from 'lucide-react';
import { aboutContent } from '../../data/portfolioData';

const PRINCIPLE_ICONS = { benchmark: Scale, evidence: FlaskConical, explain: MessageSquareText };

// Short introduction on Home. Degrees, skills and certificates have their own pages, so they are not repeated here.
export default function AboutSection({ onNavigate }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
    >
      <div className="lg:col-span-6 space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">About me</span>
          <h2 id="about-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
            {aboutContent.heading}
          </h2>
        </div>
        {aboutContent.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-slate-300 text-[0.9375rem] sm:text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-indigo-200 transition"
        >
          Get in touch <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800/90 rounded-2xl p-5 sm:p-6">
        <h3 className="font-semibold text-slate-100">How I work</h3>
        <ul className="mt-4 space-y-5">
          {aboutContent.principles.map((principle) => {
            const Icon = PRINCIPLE_ICONS[principle.id];
            return (
              <li key={principle.id} className="flex gap-4">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-slate-100 text-[0.9375rem]">{principle.title}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mt-1">{principle.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
