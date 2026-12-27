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
  X,
  ZoomIn
} from 'lucide-react';
import Modal from '../components/ui/Modal';
import {
  certificationsData,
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

function DeepLearningMark() {
  return (
    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-600 via-red-600 to-indigo-600 flex items-center justify-center shadow-sm border border-rose-400/30">
      <BrainCircuit className="w-4 h-4 text-white" />
    </div>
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
  if (brand === 'deeplearning') return <DeepLearningMark />;
  if (brand === 'zero2lab') return <Zero2LabMark />;
  return <Award className="w-6 h-6 text-indigo-400" />;
}

function CertificationCard({ cert, variants, accent = 'amber', onPreview }) {
  const [showCourses, setShowCourses] = useState(false);

  const hoverBorder =
    accent === 'sky'
      ? 'hover:border-sky-500/40 hover:shadow-sky-500/5'
      : 'hover:border-amber-500/40 hover:shadow-amber-500/5';

  const thumbHoverBorder =
    accent === 'sky'
      ? 'hover:border-sky-400/60 hover:shadow-sky-500/15'
      : 'hover:border-amber-400/60 hover:shadow-amber-500/15';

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
      <div className="flex flex-col md:flex-row gap-5 items-start justify-between">
        {/* Left / Main Credential Content */}
        <div className="flex-1 min-w-0 space-y-4 w-full">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner">
              <IssuerBadge brand={cert.brand} />
            </div>
            <div className="flex-1 space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 text-[0.6875rem] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md max-w-full leading-tight">
                  <CheckCircle2 className="w-3 h-3 shrink-0" /> <span>{cert.status}</span>
                </span>
                {cert.platform === 'Coursera' && (
                  <span className="inline-flex items-center gap-1 text-[0.6875rem] font-mono font-semibold text-sky-300 bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 rounded-md whitespace-nowrap">
                    Coursera
                  </span>
                )}
                {cert.date && (
                  <span className={`text-xs font-mono ${dateColor} uppercase tracking-wide break-words leading-snug sm:whitespace-nowrap`}>
                    {cert.date}{cert.period ? ` · ${cert.period}` : ''}
                  </span>
                )}
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
                {cert.title}
              </h2>
              <div className="text-xs sm:text-sm font-medium text-slate-300 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1 sm:gap-x-2">
                <span className="inline-flex items-center gap-1.5 text-slate-100 font-semibold">
                  <Award className={`w-4 h-4 ${awardColor} shrink-0`} />
                  {cert.issuer}
                </span>
                {cert.platform && (
                  <span className="inline-flex items-center gap-2 text-slate-200 font-medium">
                    <span className="hidden sm:inline text-slate-600" aria-hidden="true">•</span>
                    {cert.platform === 'Coursera' ? 'Offered through Coursera' : `via ${cert.platform}`}
                  </span>
                )}
                {cert.credentialId && (
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="hidden sm:inline text-slate-600" aria-hidden="true">•</span>
                    <span>ID: <span className="text-slate-200">{cert.credentialId}</span></span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl border-t border-slate-800/60 pt-3">
            {cert.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
            {cert.skills && cert.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[0.6875rem] font-mono px-2.5 py-1 rounded-lg bg-slate-950/90 text-slate-300 border border-slate-800/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {cert.pdfUrl && (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold transition"
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-400" /> Certificate PDF
                </a>
              )}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${verifyBtnStyle}`}
                >
                  {cert.verifyLabel || 'Verify Credential'} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Pixel-Crisp Dark-Framed Certificate Thumbnail */}
        {cert.previewImage && (
          <button
            type="button"
            onClick={() => onPreview(cert)}
            aria-label={`Click to enlarge ${cert.title} certificate`}
            className={`group/thumb w-[16.375rem] max-w-full shrink-0 rounded-xl bg-slate-950 p-1.5 border border-slate-700/90 ${thumbHoverBorder} shadow-lg transition-colors duration-200 text-left self-center md:self-start`}
          >
            <div className="w-full rounded-lg overflow-hidden bg-white">
              <img
                src={cert.thumb1x || cert.previewImage}
                srcSet={
                  cert.thumb1x && cert.thumb2x
                    ? `${cert.thumb1x} 1x, ${cert.thumb2x} 2x`
                    : undefined
                }
                alt={`${cert.title} thumbnail`}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <div className="flex items-center justify-center gap-1.5 pt-1.5 pb-0.5 text-[0.6875rem] font-mono font-semibold text-slate-300 group-hover/thumb:text-indigo-300 transition-colors">
              <ZoomIn className="w-3.5 h-3.5 text-indigo-400" />
              <span>Click to enlarge</span>
            </div>
          </button>
        )}
      </div>

      {cert.courses && cert.courses.length > 0 && (
        <div className="pt-2 border-t border-slate-800/60">
          <button
            type="button"
            onClick={() => setShowCourses((prev) => !prev)}
            aria-expanded={showCourses}
            className="w-full flex flex-wrap items-center justify-between gap-2 text-left py-1 text-xs font-mono text-slate-400 hover:text-slate-200 transition group"
          >
            <span className="uppercase tracking-wider">
              Included Courses ({cert.courses.length} / {cert.courses.length} Completed)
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
                      <span className="text-slate-400 font-mono text-[0.6875rem] shrink-0">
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

export default function CertificatesView() {
  const { cardContainerVariants, cardItemVariants } = useMotionVariants();
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <div className="space-y-10 py-4">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Verified Credentials</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
          Certificates & Specializations
        </h1>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl">
          Industry-recognized global specializations and practical technical training with direct credential verification.
        </p>
      </div>

      {/* Global / Professional Certifications */}
      {certificationsData.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
              Global Professional Certifications
            </span>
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
                onPreview={setPreviewCert}
              />
            ))}
          </motion.div>
        </div>
      )}

      {/* Local Certifications */}
      {localCertificationsData.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
              Local Certifications
            </span>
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
                onPreview={setPreviewCert}
              />
            ))}
          </motion.div>
        </div>
      )}

      {/* Certificate Lightbox Preview Modal */}
      <Modal
        open={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        labelledBy="certificate-preview-title"
        panelClassName="max-w-3xl p-4 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto"
      >
        {previewCert && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
              <div className="min-w-0">
                <span className="text-[0.6875rem] font-mono uppercase tracking-widest text-indigo-400 block">
                  Official Credential Preview
                </span>
                <h3 id="certificate-preview-title" className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {previewCert.issuer}
                  {previewCert.platform ? ` • ${previewCert.platform}` : ''}
                  {previewCert.credentialId ? ` • ID: ${previewCert.credentialId}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800 shrink-0"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 p-1.5 shadow-inner">
              <img
                src={previewCert.previewImage}
                alt={previewCert.title}
                className="w-full h-auto rounded-lg block"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                {previewCert.pdfUrl && (
                  <a
                    href={previewCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold transition"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-400" /> Open Full PDF
                  </a>
                )}
                {previewCert.credentialUrl && (
                  <a
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
                  >
                    {previewCert.verifyLabel || 'Verify Credential'} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
              >
                Close
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
