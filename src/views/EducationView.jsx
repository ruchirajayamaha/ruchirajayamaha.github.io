import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  GraduationCap
} from 'lucide-react';
import {
  certificationsData,
  educationData,
  localCertificationsData
} from '../data/portfolioData';
import { useMotionVariants } from '../lib/motion';

function MicrosoftMark() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 21 21" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  );
}

function Zero2LabMark() {
  return (
    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center shadow-sm">
      <BrainCircuit className="w-4 h-4 text-white" />
    </div>
  );
}

function IssuerBadge({ brand }) {
  if (brand === 'microsoft') return <MicrosoftMark />;
  if (brand === 'zero2lab') return <Zero2LabMark />;
  return <Award className="w-6 h-6 text-indigo-400" />;
}

function CertificationCard({ cert, variants, accent = 'amber' }) {
  const [showCourses, setShowCourses] = useState(false);

  const hoverBorder =
    accent === 'sky'
      ? 'hover:border-sky-500/40 hover:shadow-sky-500/5'
      : 'hover:border-amber-500/40 hover:shadow-amber-500/5';

  const dateColor = accent === 'sky' ? 'text-sky-400/90' : 'text-amber-400/90';
  const awardColor = accent === 'sky' ? 'text-sky-400' : 'text-amber-400';
  const verifyBtnStyle =
    accent === 'sky'
      ? 'bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/30 text-sky-300'
      : 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300';

  return (
    <motion.div
      variants={variants}
      className={`bg-slate-900/60 border border-slate-800/90 rounded-2xl p-5 sm:p-6 hover:shadow-xl ${hoverBorder} transition-all duration-300 space-y-4`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner">
            <IssuerBadge brand={cert.brand} />
          </div>
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">
                <CheckCircle2 className="w-3 h-3" /> {cert.status}
              </span>
              {cert.platform === 'Coursera' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-sky-300 bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 rounded-md">
                  Coursera
                </span>
              )}
              {cert.date && (
                <span className={`text-xs font-mono ${dateColor} uppercase tracking-wide`}>
                  {cert.date}{cert.period ? ` • ${cert.period}` : ''}
                </span>
              )}
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
              {cert.title}
            </h4>
            <p className="text-xs sm:text-sm font-medium text-slate-300 flex flex-wrap items-center gap-1.5">
              <Award className={`w-4 h-4 ${awardColor} shrink-0`} />
              <span className="text-slate-100 font-semibold">{cert.issuer}</span>
              {cert.platform && (
                <>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-200 font-medium">
                    {cert.platform === 'Coursera' ? 'Offered through Coursera' : `via ${cert.platform}`}
                  </span>
                </>
              )}
              {cert.credentialId && (
                <>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs font-mono text-slate-400">
                    ID: <span className="text-slate-300">{cert.credentialId}</span>
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
          {cert.pdfUrl && (
            <a
              href={cert.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" /> Certificate PDF
            </a>
          )}
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition ${verifyBtnStyle}`}
            >
              {cert.verifyLabel || 'Verify Credential'} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed max-w-4xl border-t border-slate-800/60 pt-3">
        {cert.summary}
      </p>

      {cert.skills && cert.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {cert.skills.map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-950/90 text-slate-300 border border-slate-800/80"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {cert.courses && cert.courses.length > 0 && (
        <div className="pt-2 border-t border-slate-800/60">
          <button
            type="button"
            onClick={() => setShowCourses((prev) => !prev)}
            aria-expanded={showCourses}
            className="w-full flex items-center justify-between text-left py-1 text-xs font-mono text-slate-400 hover:text-slate-200 transition group"
          >
            <span className="uppercase tracking-wider">
              Included Specialization Courses ({cert.courses.length} / {cert.courses.length} Completed)
            </span>
            <span className="inline-flex items-center gap-1 text-indigo-400 group-hover:text-indigo-300 font-sans font-medium">
              {showCourses ? 'Hide courses' : `View all ${cert.courses.length} courses`}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${showCourses ? 'rotate-180' : ''}`}
              />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showCourses && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3">
                  {cert.courses.map((courseTitle, index) => (
                    <div
                      key={courseTitle}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-slate-500 font-mono text-[11px] shrink-0">
                        0{index + 1}
                      </span>
                      <span className="text-slate-300 leading-snug">
                        {courseTitle}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

export default function EducationView() {
  const { cardContainerVariants, cardItemVariants } = useMotionVariants();

  return (
    <div className="space-y-10 py-4">
      <div className="space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Academic Background</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">Education & Credentials</h2>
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
              <div className="absolute -left-[39px] top-4 w-3.5 h-3.5 rounded-full bg-indigo-500 border-4 border-slate-950 group-hover:scale-125 transition" />

              <div className="bg-slate-900/50 border border-slate-800/90 rounded-2xl p-5 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 space-y-3 shadow-sm">
                <div className="flex items-start gap-4">
                  {/* Official Institution Logo Container */}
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
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">{edu.degree}</h3>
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

      {/* Global / Professional Certifications */}
      {certificationsData.length > 0 && (
        <div className="space-y-5 pt-2">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Global Industry Credentials</span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
              Professional Certifications
            </h3>
          </div>

          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-5"
          >
            {certificationsData.map((cert) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                variants={cardItemVariants}
                accent="amber"
              />
            ))}
          </motion.div>
        </div>
      )}

      {/* Local Certifications */}
      {localCertificationsData.length > 0 && (
        <div className="space-y-5 pt-2">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Regional & Specialized Training</span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
              Local Certifications
            </h3>
          </div>

          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            animate="visible"
            className={`grid grid-cols-1 ${localCertificationsData.length > 1 ? 'lg:grid-cols-2' : ''} gap-5`}
          >
            {localCertificationsData.map((cert) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                variants={cardItemVariants}
                accent="sky"
              />
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}
