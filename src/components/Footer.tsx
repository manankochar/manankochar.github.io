import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060a] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-slate-300">
            Designed &amp; Built by <span className="text-[#00ff9d]">Manan Kochar</span>.
          </p>
          <p className="font-mono text-xs text-slate-500">
            Powered by curiosity, caffeine and questionable debugging decisions.
          </p>
          <p className="font-mono text-[11px] text-slate-600">© 2026 Manan Kochar.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-[#0b0f17] p-2.5 text-slate-400 transition hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-[#0b0f17] p-2.5 text-slate-400 transition hover:border-sky-400/50 hover:text-sky-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-[#0b0f17] p-2.5 text-slate-400 transition hover:border-purple-400/50 hover:text-purple-400"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b0f17] px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
