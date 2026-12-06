import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileDown, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume options"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0b0f17] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00ff9d]/30 bg-[#00ff9d]/10 text-[#00ff9d]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Manan Kochar — Resume
              </h3>
              <p className="font-mono text-[11px] text-slate-400">
                Choose how you&apos;d like to access the PDF
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="rounded-lg border border-slate-800 bg-[#070a10] p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3">
          <a
            href={PROFILE.resumeDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="group flex items-center justify-between rounded-xl border border-sky-400/40 bg-sky-500/10 p-4 transition hover:border-sky-400 hover:bg-sky-500/15"
          >
            <div>
              <div className="font-mono text-sm font-semibold text-sky-300">
                View Resume Online
              </div>
              <div className="mt-0.5 text-xs text-slate-400">
                Opens in Google Drive viewer in a new tab
              </div>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={PROFILE.resumePath}
            download="Manan_Kochar_Resume.pdf"
            onClick={onClose}
            className="group flex items-center justify-between rounded-xl border border-[#00ff9d]/40 bg-[#00ff9d]/10 p-4 transition hover:border-[#00ff9d] hover:bg-[#00ff9d]/15"
          >
            <div>
              <div className="font-mono text-sm font-semibold text-[#00ff9d]">
                Download Resume PDF
              </div>
              <div className="mt-0.5 text-xs text-slate-400">
                Saves Manan_Kochar_Resume.pdf directly to your device
              </div>
            </div>
            <FileDown className="h-5 w-5 shrink-0 text-[#00ff9d] transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs text-slate-400 hover:text-white"
          >
            Cancel [ESC]
          </button>
        </div>
      </motion.div>
    </div>
  );
}
