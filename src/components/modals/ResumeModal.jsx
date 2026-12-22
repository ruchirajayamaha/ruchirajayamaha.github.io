import { Check, Copy, Download, ExternalLink, FileText, Mail, X } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { LinkedinIcon } from '../ui/SocialIcons';
import Modal from '../ui/Modal';

// Flip to true after placing an approved resume.pdf in public/ to avoid 404 requests.
const RESUME_PDF_AVAILABLE = false;
const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;
const REQUEST_CV_HREF = `mailto:${personalInfo.email}?subject=${encodeURIComponent('CV Request via Portfolio')}&body=${encodeURIComponent(
  `Hi Ruchira,\n\nI came across your portfolio and would like to request your latest CV.\n\nRole / team:\n\nThanks,\n`
)}`;

const actionClass = 'w-full p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-slate-200 font-medium text-sm transition flex items-center justify-between';

function ResumeOptions({ onClose, onCopyEmail, copiedEmail }) {
  return (
    <>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
        aria-label="Close modal"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="pr-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
          Curriculum Vitae
        </span>
        <h3 id="resume-modal-title" className="text-xl font-bold text-white mt-1">
          {RESUME_PDF_AVAILABLE ? personalInfo.name : 'Request CV'}
        </h3>
        {!RESUME_PDF_AVAILABLE && (
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            A direct PDF download is not currently published here. Send a quick request by email or connect on LinkedIn to receive my latest CV.
          </p>
        )}
      </div>

      {RESUME_PDF_AVAILABLE ? (
        <div className="space-y-3">
          <a
            href={RESUME_URL}
            download="Ruchira_Jayamaha_Resume.pdf"
            className="w-full p-3.5 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center justify-between shadow-md"
          >
            <span className="flex items-center gap-2"><Download className="w-4 h-4" /> Download PDF</span>
          </a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-slate-400" /> View in Browser</span>
            <ExternalLink className="w-4 h-4 text-slate-500" />
          </a>
        </div>
      ) : (
        <div className="space-y-3">
          <a
            href={REQUEST_CV_HREF}
            className="w-full p-3.5 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center justify-between shadow-md"
          >
            <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> Request CV by Email</span>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>

          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <span className="flex items-center gap-2"><LinkedinIcon className="w-4 h-4 text-sky-400" /> View LinkedIn Profile</span>
            <ExternalLink className="w-4 h-4 text-slate-500" />
          </a>

          <button onClick={onCopyEmail} className={actionClass}>
            <span className="flex items-center gap-2">
              <Copy className="w-4 h-4 text-slate-400" />
              {copiedEmail ? <span className="text-emerald-400 font-semibold">Copied!</span> : <span>Copy Email Address</span>}
            </span>
            {copiedEmail && <Check className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      )}
    </>
  );
}

export default function ResumeModal({ open, onClose, ...optionProps }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="resume-modal-title" panelClassName="max-w-md p-6 sm:p-7 space-y-5">
      <ResumeOptions onClose={onClose} {...optionProps} />
    </Modal>
  );
}
