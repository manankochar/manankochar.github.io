import { useEffect, useState } from 'react';
import { Command, FileDown, Menu, Palette, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export type ThemePreset = 'cyber' | 'neural' | 'matrix';

interface NavbarProps {
  theme: ThemePreset;
  onThemeChange: (t: ThemePreset) => void;
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'arsenal' },
  { id: 'github', label: 'github' },
  { id: 'leetcode', label: 'dsa' },
  { id: 'contact', label: 'contact' },
];

const THEMES: { id: ThemePreset; label: string; dot: string }[] = [
  { id: 'cyber', label: 'Cyber Obsidian', dot: '#00ff9d' },
  { id: 'neural', label: 'Neural Cyan', dot: '#22d3ee' },
  { id: 'matrix', label: 'Matrix Phosphor', dot: '#10b981' },
];

export function Navbar({ theme, onThemeChange, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      for (const link of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(link.id);
          return;
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    onThemeChange(next.id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#05070b]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#05070b]/60 backdrop-blur-sm'
      }`}
    >
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] transition-[width] duration-75"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
        }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Identity */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-slate-100"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-700/80 bg-[#0b0f17] text-xs font-bold transition group-hover:border-[#00ff9d]/70"
            style={{ color: 'var(--accent-primary)' }}
          >
            &gt;_
          </span>
          <span>
            manan<span style={{ color: 'var(--accent-primary)' }}>.kochar</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded px-2.5 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? 'bg-slate-800/70 text-[#00ff9d]'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-100'
                }`}
              >
                [{link.label}]
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded border border-slate-800 bg-[#0b0f17] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white sm:inline-flex"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5 text-sky-400" />
            <span>Cmd</span>
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            className="inline-flex items-center gap-1.5 rounded border border-slate-800 bg-[#0b0f17] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600"
            title={`Theme: ${THEMES.find((t) => t.id === theme)?.label} (click to switch)`}
            aria-label="Switch color preset"
          >
            <Palette className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span className="hidden md:inline">
              {THEMES.find((t) => t.id === theme)?.id}
            </span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Manan_Kochar_Resume.pdf"
            className="hidden items-center gap-1.5 rounded border border-[#00ff9d]/40 bg-[#00ff9d]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#00ff9d] transition hover:bg-[#00ff9d]/20 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-slate-800 bg-[#0b0f17] p-2 text-slate-300 hover:text-white lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#070a10] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded border border-slate-800/80 bg-[#0b0f17] px-3 py-2 font-mono text-xs text-slate-300 hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
              >
                [{link.label}]
              </a>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded border border-slate-800 bg-[#0b0f17] py-2 font-mono text-xs text-slate-300"
            >
              <Command className="h-3.5 w-3.5 text-sky-400" />
              Command Palette
            </button>
            <a
              href={PROFILE.resumePath}
              download="Manan_Kochar_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded border border-[#00ff9d]/40 bg-[#00ff9d]/10 py-2 font-mono text-xs text-[#00ff9d]"
            >
              <FileDown className="h-3.5 w-3.5" />
              Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
