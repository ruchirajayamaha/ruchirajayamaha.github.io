import { useEffect } from 'react';
import { Check, Copy, Mail, Wrench } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/ui/SocialIcons';

export default function MaintenanceView({ onCopyEmail, copiedEmail }) {
  useEffect(() => {
    document.title = 'Updating Portfolio | Ruchira Jayamaha';
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-stochastic-grid opacity-35 pointer-events-none" />
      <div className="fixed inset-0 -z-10 bg-ambient pointer-events-none" />

      <main className="w-full max-w-lg bg-slate-900/70 border border-slate-800/90 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-2xl">
        <div className="flex justify-center">
          <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 border border-indigo-400/50 flex items-center justify-center font-mono text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25">
            RJ
          </span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono font-semibold">
          <Wrench className="w-3.5 h-3.5" />
          <span>Temporarily Offline for Updates</span>
        </div>

        <div className="space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Portfolio Under Maintenance
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            This portfolio is currently being updated with new work and improvements. It will be back online shortly.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
          >
            <Mail className="w-3.5 h-3.5" /> Email Me
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700/90 bg-slate-950/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-mono transition"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium transition"
          >
            <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium transition"
          >
            <GithubIcon className="w-3.5 h-3.5" /> GitHub
          </a>
        </div>
      </main>

      <p className="mt-6 text-xs text-slate-500 font-mono">
        © {new Date().getFullYear()} {personalInfo.name}
      </p>
    </div>
  );
}
