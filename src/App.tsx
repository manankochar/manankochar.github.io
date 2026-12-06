import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BootLoader } from './components/BootLoader';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { EducationCertsSection } from './components/EducationCertsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ThemePreset } from './components/Navbar';
import { NerdCompanion } from './components/NerdCompanion';
import { NeuralBackground } from './components/NeuralBackground';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolioData';

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
);
const GitHubSection = lazy(() =>
  import('./components/GitHubSection').then((m) => ({ default: m.GitHubSection })),
);
const LeetCodeSection = lazy(() =>
  import('./components/LeetCodeSection').then((m) => ({ default: m.LeetCodeSection })),
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection })),
);

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="h-48 animate-pulse rounded-xl border border-slate-800 bg-[#0b0f17]" />
    </div>
  );
}

export function App() {
  const [booted, setBooted] = useState(false);
  const [theme, setTheme] = useState<ThemePreset>('cyber');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [matrixBoost, setMatrixBoost] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    showToast(`Copied ${PROFILE.email} to clipboard`);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }, [showToast]);

  const handleToggleMatrix = useCallback(() => {
    setMatrixBoost((prev) => {
      const next = !prev;
      if (next) setTheme('matrix');
      else setTheme('cyber');
      showToast(next ? 'Neural Matrix Boost: ENABLED' : 'Neural Matrix Boost: STANDARD');
      return next;
    });
  }, [showToast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Ctrl+K / Cmd+K Command Palette & Konami Code Easter Egg
  useEffect(() => {
    let konamiIdx = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === KONAMI_SEQUENCE[konamiIdx] || e.key.toLowerCase() === KONAMI_SEQUENCE[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI_SEQUENCE.length) {
          konamiIdx = 0;
          handleToggleMatrix();
        }
      } else {
        konamiIdx = 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggleMatrix]);

  useEffect(() => {
    const onScroll = () => setShowFloatingTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="tech-grid-bg relative min-h-screen w-full overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {!booted && <BootLoader onComplete={() => setBooted(true)} />}

      <CustomCursor />
      <NeuralBackground matrixBoost={matrixBoost} />

      <div className="relative z-10 flex min-h-screen w-full min-w-0 flex-col overflow-x-clip">
        <Navbar
          theme={theme}
          onThemeChange={setTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="w-full min-w-0 flex-1 overflow-x-clip">
          <HeroSection
            onToggleMatrix={handleToggleMatrix}
            onSelectProject={(id) => {
              setSelectedProjectId(id);
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onOpenResume={() => setResumeOpen(true)}
          />

          <AboutSection />

          <ExperienceSection />

          <Suspense fallback={<SectionFallback />}>
            <ProjectsSection
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
            />
          </Suspense>

          <SkillsSection />

          <Suspense fallback={<SectionFallback />}>
            <GitHubSection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <LeetCodeSection />
          </Suspense>

          <EducationCertsSection />

          <Suspense fallback={<SectionFallback />}>
            <ContactSection
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
            />
          </Suspense>
        </main>

        <Footer />
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(id) => {
          setSelectedProjectId(id);
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onThemeChange={setTheme}
        onToggleMatrix={handleToggleMatrix}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-lg border border-[#00ff9d]/50 bg-[#0b0f17]/95 px-4 py-2 font-mono text-xs text-[#00ff9d] shadow-xl backdrop-blur"
        >
          {toast}
        </div>
      )}

      {/* Floating Back to Top */}
      {showFloatingTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 rounded-full border border-slate-700 bg-[#0b0f17]/90 p-3 text-slate-300 shadow-lg backdrop-blur transition hover:border-[#00ff9d] hover:text-[#00ff9d]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <NerdCompanion />
    </div>
  );
}

export default App;
