import { useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

interface InteractiveTerminalProps {
  onToggleMatrix: () => void;
  onSelectProject?: (id: string) => void;
}

const INITIAL_HISTORY: TerminalLine[] = [
  { id: 1, type: 'cmd', text: 'whoami' },
  { id: 2, type: 'accent', text: 'manan_kochar' },
  { id: 3, type: 'cmd', text: 'current_focus' },
  { id: 4, type: 'out', text: 'AI Engineering + Full Stack Development' },
  { id: 5, type: 'cmd', text: 'location' },
  { id: 6, type: 'out', text: 'New Delhi, India' },
  { id: 7, type: 'cmd', text: 'status' },
  { id: 8, type: 'accent', text: 'Building something interesting...' },
];

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'github', 'resume', 'contact'];

export function InteractiveTerminal({ onToggleMatrix, onSelectProject }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([
    'whoami',
    'current_focus',
    'location',
    'status',
  ]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(100);

  const pushLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev.slice(-45),
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 20)]);
    setHistoryIdx(-1);

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [{ type: 'cmd', text: trimmed }];

    switch (cmd) {
      case 'help':
        out.push(
          { type: 'accent', text: 'Available commands:' },
          { type: 'out', text: '  whoami        -> identity & role' },
          { type: 'out', text: '  about         -> jump to Behind the Code' },
          { type: 'out', text: '  experience    -> WESEE-DRDO, S3 Infotech, YHills' },
          { type: 'out', text: '  projects      -> list featured AI & full-stack systems' },
          { type: 'out', text: '  skills        -> inspect technical arsenal' },
          { type: 'out', text: '  github        -> jump to GitHub telemetry & repos' },
          { type: 'out', text: '  resume        -> download or view resume PDF' },
          { type: 'out', text: '  contact       -> email, LinkedIn & contact form' },
          { type: 'out', text: '  neofetch      -> print system spec sheet' },
          { type: 'out', text: '  matrix        -> toggle neural matrix boost' },
          { type: 'out', text: '  clear         -> clear terminal buffer' },
        );
        break;
      case 'whoami':
        out.push({
          type: 'accent',
          text: `${PROFILE.terminalUser} :: ${PROFILE.primaryTitle} (${PROFILE.degree})`,
        });
        break;
      case 'current_focus':
        out.push({
          type: 'out',
          text: 'AI Engineering (Computer Vision, RAG, LLMs) + Full Stack Development',
        });
        break;
      case 'location':
        out.push({ type: 'out', text: `${PROFILE.location} [IST / UTC+5:30]` });
        break;
      case 'status':
        out.push({
          type: 'accent',
          text: `● ${PROFILE.statusText} — Building something interesting...`,
        });
        break;
      case 'about':
        out.push({
          type: 'out',
          text: 'CS Engineering undergrad (2023–2027) · Former AI Full-Stack Intern @ WESEE – DRDO. Jumping to #about...',
        });
        scrollToSection('about');
        break;
      case 'experience':
        EXPERIENCES.forEach((exp) => {
          out.push({
            type: 'out',
            text: `• ${exp.role} @ ${exp.company} (${exp.period})`,
          });
        });
        out.push({ type: 'accent', text: 'Jumping to #experience...' });
        scrollToSection('experience');
        break;
      case 'projects':
        PROJECTS.forEach((p, i) => {
          out.push({
            type: 'out',
            text: `[0${i + 1}] ${p.title} — ${p.technologies.slice(0, 4).join(', ')}`,
          });
        });
        out.push({ type: 'accent', text: 'Tip: type "open 1" .. "open 5" or jumping to #projects...' });
        scrollToSection('projects');
        break;
      case 'skills':
        SKILL_CATEGORIES.forEach((cat) => {
          out.push({
            type: 'out',
            text: `${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`,
          });
        });
        scrollToSection('skills');
        break;
      case 'github':
        out.push({ type: 'accent', text: `Opening GitHub section (${PROFILE.githubUrl})...` });
        scrollToSection('github');
        break;
      case 'resume':
        out.push(
          { type: 'accent', text: 'Triggering resume PDF download (Manan_Kochar_Resume.pdf)...' },
          { type: 'out', text: `Google Drive mirror: ${PROFILE.resumeDriveUrl}` },
        );
        {
          const a = document.createElement('a');
          a.href = PROFILE.resumePath;
          a.download = 'Manan_Kochar_Resume.pdf';
          a.click();
        }
        break;
      case 'leetcode':
        out.push({ type: 'accent', text: `Opening LeetCode DSA dashboard (${PROFILE.leetcodeUrl})...` });
        scrollToSection('leetcode');
        break;
      case 'contact':
        out.push(
          { type: 'accent', text: `Email: ${PROFILE.email}` },
          { type: 'out', text: `LinkedIn: ${PROFILE.linkedinUrl}` },
          { type: 'out', text: 'Scrolling to #contact...' },
        );
        scrollToSection('contact');
        break;
      case 'neofetch':
        out.push(
          { type: 'accent', text: 'manan@kochar-hq' },
          { type: 'out', text: '---------------' },
          { type: 'out', text: 'Role     : AI Software Development Engineer' },
          { type: 'out', text: 'Exp      : WESEE – DRDO (AI Full-Stack Intern)' },
          { type: 'out', text: 'Stack    : Python, PyTorch, YOLO, RAG, FastAPI, React, Docker' },
          { type: 'out', text: 'Degree   : B.Tech CSE (2023–2027)' },
          { type: 'out', text: 'Location : New Delhi, India' },
        );
        break;
      case 'matrix':
      case 'sudo hire manan':
        onToggleMatrix();
        out.push({
          type: 'accent',
          text:
            cmd === 'sudo hire manan'
              ? '[ACCESS GRANTED] Telemetry boosted. Navigating to #contact...'
              : '[OK] Toggled Neural Matrix background boost.',
        });
        if (cmd === 'sudo hire manan') {
          scrollToSection('contact');
        }
        break;
      default: {
        const openMatch = cmd.match(/^open\s+([1-5])$/);
        if (openMatch && onSelectProject) {
          const idx = Number(openMatch[1]) - 1;
          const proj = PROJECTS[idx];
          if (proj) {
            out.push({ type: 'accent', text: `Opening dossier: ${proj.title}...` });
            onSelectProject(proj.id);
            break;
          }
        }
        out.push({
          type: 'error',
          text: `zsh: command not found: ${trimmed}. Type "help" for available commands.`,
        });
      }
    }

    pushLines(out);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = QUICK_COMMANDS.concat(['whoami', 'neofetch', 'clear']).find((c) =>
        c.startsWith(q),
      );
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="panel-surface hud-scanlines relative flex flex-col overflow-hidden rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.6)]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#080c13] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9d]/90" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <TerminalIcon className="h-3 w-3 text-[#00ff9d]" />
            manan@ai-hq:~
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400/80">
          interactive shell
        </span>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="h-[250px] space-y-1.5 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed sm:h-[272px] sm:text-[13px]"
      >
        {lines.map((line) => {
          if (line.type === 'cmd') {
            return (
              <div key={line.id} className="flex items-center gap-2 text-slate-200">
                <span className="text-[#00ff9d]">$</span>
                <span>{line.text}</span>
              </div>
            );
          }
          if (line.type === 'accent') {
            return (
              <div key={line.id} className="pl-4 text-[#00ff9d]">
                {line.text}
              </div>
            );
          }
          if (line.type === 'error') {
            return (
              <div key={line.id} className="pl-4 text-rose-400">
                {line.text}
              </div>
            );
          }
          return (
            <div key={line.id} className="pl-4 text-slate-300">
              {line.text}
            </div>
          );
        })}

        {/* Active Prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="text-[#00ff9d]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'projects', 'skills'..."
            aria-label="Interactive developer terminal input"
            className="w-full bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none sm:text-[13px]"
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>

      {/* Clickable Quick Commands */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 bg-[#070a10] px-3 py-2">
        <span className="mr-1 font-mono text-[10px] text-slate-500">run:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="rounded border border-slate-800 bg-[#0d131f] px-2 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
