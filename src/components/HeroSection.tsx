import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Clock,
  Code2,
  Cpu,
  FileDown,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { InteractiveTerminal } from './InteractiveTerminal';

interface HeroSectionProps {
  onToggleMatrix: () => void;
  onSelectProject: (id: string) => void;
  onOpenResume: () => void;
}

function useTypewriter(words: string[], typingSpeed = 58, deletingSpeed = 34, pauseMs = 1500) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(() => (prefersReduced ? words[0] : ''));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    const current = words[wordIdx % words.length];
    let timer: number;

    if (!isDeleting && text === current) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIdx((prev) => (prev + 1) % words.length);
      }, 120);
    } else {
      timer = window.setTimeout(
        () => {
          setText(
            isDeleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1),
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timer);
  }, [deletingSpeed, isDeleting, pauseMs, prefersReduced, text, typingSpeed, words, wordIdx]);

  return text;
}

function useNewDelhiClock() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr(new Date().toTimeString().slice(0, 8));
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

export function HeroSection({ onToggleMatrix, onSelectProject, onOpenResume }: HeroSectionProps) {
  const typedTitle = useTypewriter(PROFILE.animatedTitles);
  const delhiTime = useNewDelhiClock();

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-58px)] lg:max-h-[960px] items-center overflow-hidden border-b border-slate-800/70 py-14 sm:py-20"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#00ff9d]/5 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-96 w-96 rounded-full bg-sky-500/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Brand & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Top Status + Live Clock Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-3 py-1 font-mono text-xs text-[#00ff9d]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00ff9d] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00ff9d]" />
              </span>
              {PROFILE.statusText}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0b0f17] px-3 py-1 font-mono text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>New Delhi, IN</span>
              <span className="text-slate-600">|</span>
              <Clock className="h-3 w-3 text-[#00ff9d]" />
              <span className="tabular-nums text-slate-200">{delhiTime || '--:--:--'} IST</span>
            </span>
          </div>

          {/* Intro */}
          <p className="mb-3 font-mono text-sm tracking-wide text-sky-400 sm:text-base">
            <span className="text-[#00ff9d]">$</span> Hey, I&apos;m Manan Kochar.
          </p>

          {/* Main Headline */}
          <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            I build{' '}
            <span className="bg-gradient-to-r from-[#00ff9d] via-sky-400 to-purple-400 bg-clip-text text-transparent">
              intelligent systems
            </span>{' '}
            and software that actually do things.
          </h1>

          {/* Typewriter Role Line */}
          <div className="mt-5 flex min-h-[2.25rem] flex-wrap items-center gap-2 font-mono text-sm font-medium text-slate-200 sm:text-xl">
            <span className="text-[#00ff9d]">&gt;</span>
            <span>{typedTitle}</span>
            <span className="inline-block h-5 w-2 bg-[#00ff9d] animate-cursor" />
          </div>

          {/* Subheadline */}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          {/* 3 Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#00ff9d] px-5 py-3 font-mono text-sm font-semibold text-[#05070b] transition hover:bg-[#34ffb0] hover:shadow-[0_0_24px_rgba(0,255,157,0.3)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0b0f17] px-5 py-3 font-mono text-sm font-medium text-slate-100 transition hover:border-sky-400/60 hover:text-sky-300"
            >
              <FileDown className="h-4 w-4 text-sky-400" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-5 py-3 font-mono text-sm font-medium text-slate-300 transition hover:border-purple-400/60 hover:text-purple-300"
            >
              <Send className="h-4 w-4 text-purple-400" />
              <span>Let&apos;s Connect</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/70 pt-6 font-mono text-xs text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#00ff9d]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-sky-400"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-amber-400"
            >
              <Code2 className="h-4 w-4" />
              <span>LeetCode</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition hover:text-purple-400"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Workstation Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="space-y-3">
            <InteractiveTerminal
              onToggleMatrix={onToggleMatrix}
              onSelectProject={onSelectProject}
              onOpenResume={onOpenResume}
            />

            {/* Mini Telemetry Strip below terminal */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              <div className="panel-surface min-w-0 rounded-lg px-2.5 py-2.5 sm:px-3">
                <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  <Cpu className="h-3 w-3 shrink-0 text-[#00ff9d]" />
                  <span className="truncate">Past R&amp;D</span>
                </div>
                <div className="mt-1 truncate font-mono text-[11px] font-semibold text-slate-200 sm:text-xs">
                  WESEE · DRDO
                </div>
              </div>
              <div className="panel-surface min-w-0 rounded-lg px-2.5 py-2.5 sm:px-3">
                <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Degree
                </div>
                <div className="mt-1 truncate font-mono text-[11px] font-semibold text-slate-200 sm:text-xs">
                  B.Tech CSE &apos;27
                </div>
              </div>
              <div className="panel-surface min-w-0 rounded-lg px-2.5 py-2.5 sm:px-3">
                <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Quick Nav
                </div>
                <div className="mt-1 truncate font-mono text-[11px] font-semibold text-sky-400 sm:text-xs">
                  Ctrl + K
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
