import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Copy,
  FileDown,
  FolderGit2,
  Mail,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import type { ThemePreset } from './Navbar';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onThemeChange: (theme: ThemePreset) => void;
  onToggleMatrix: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onThemeChange,
  onToggleMatrix,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: CommandItem[] = useMemo(() => {
    const jumpTo = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'nav-hero', group: 'Navigate', label: 'Go to Hero / Terminal', hint: '#hero', icon: Terminal, action: () => jumpTo('hero') },
      { id: 'nav-about', group: 'Navigate', label: 'Behind the Code (About)', hint: '#about', icon: Code2, action: () => jumpTo('about') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience Timeline (WESEE – DRDO)', hint: '#experience', icon: ArrowRight, action: () => jumpTo('experience') },
      { id: 'nav-proj', group: 'Navigate', label: 'Featured Projects', hint: '#projects', icon: FolderGit2, action: () => jumpTo('projects') },
      { id: 'nav-skills', group: 'Navigate', label: 'My Arsenal (Tech Stack)', hint: '#skills', icon: Sparkles, action: () => jumpTo('skills') },
      { id: 'nav-gh', group: 'Navigate', label: 'GitHub Telemetry & Heatmap', hint: '#github', icon: GitHubIcon, action: () => jumpTo('github') },
      { id: 'nav-lc', group: 'Navigate', label: 'LeetCode & DSA Dashboard', hint: '#leetcode', icon: Code2, action: () => jumpTo('leetcode') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Send Message', hint: '#contact', icon: Mail, action: () => jumpTo('contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Inspect Project',
        label: p.title,
        hint: p.codeName,
        icon: FolderGit2,
        action: () => {
          onClose();
          onSelectProject(p.id);
        },
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'Manan_Kochar_Resume.pdf',
        icon: FileDown,
        action: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumePath;
          a.download = 'Manan_Kochar_Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'act-resume-drive',
        group: 'Actions',
        label: 'View Resume on Google Drive',
        hint: 'drive.google.com',
        icon: FileDown,
        action: () => {
          window.open(PROFILE.resumeDriveUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-gh',
        group: 'External',
        label: 'Open GitHub Profile',
        hint: 'github.com/manankochar',
        icon: GitHubIcon,
        action: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-li',
        group: 'External',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/manankochar',
        icon: LinkedInIcon,
        action: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'theme-cyber',
        group: 'Appearance',
        label: 'Theme: Cyber Obsidian',
        hint: 'Green + Cyan',
        icon: Palette,
        action: () => {
          onThemeChange('cyber');
          onClose();
        },
      },
      {
        id: 'theme-neural',
        group: 'Appearance',
        label: 'Theme: Neural Cyan',
        hint: 'Cyan + Violet',
        icon: Palette,
        action: () => {
          onThemeChange('neural');
          onClose();
        },
      },
      {
        id: 'theme-matrix',
        group: 'Appearance',
        label: 'Toggle Neural Matrix Boost',
        hint: 'Easter Egg',
        icon: Sparkles,
        action: () => {
          onToggleMatrix();
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onSelectProject, onThemeChange, onToggleMatrix]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  const safeIndex = filtered.length ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, safeIndex]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer Command Palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-slate-700/80 bg-[#0b0f17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-[#00ff9d]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, section, or project (e.g. 'RAG', 'DRDO', 'resume')..."
            className="w-full bg-transparent font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-slate-500">
              No matching command found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition ${
                    active ? 'bg-slate-800/85 text-white' : 'text-slate-300 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#00ff9d]' : 'text-slate-400'
                      }`}
                    />
                    <div>
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="font-mono text-[11px] text-slate-500">{item.group}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">{item.hint}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-[#070a10] px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>↑↓ navigate · ↵ execute · esc close</span>
          <span className="text-[#00ff9d]">manan.hq://cmd</span>
        </div>
      </div>
    </div>
  );
}
