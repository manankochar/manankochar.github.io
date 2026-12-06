import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, Lock, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectsSectionProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

const CATEGORIES = ['All', 'AI / Systems', 'Computer Vision', 'Data Intelligence', 'Full Stack'] as const;

export function ProjectsSection({ selectedProjectId, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const activeProject: ProjectItem | undefined = PROJECTS.find(
    (p) => p.id === selectedProjectId,
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, onSelectProject]);

  return (
    <section id="projects" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00ff9d]">
              // 03. SHIPPED SYSTEMS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              AI pipelines, computer vision surveillance, async OSINT streams, and production web products. Click any card to inspect the full architecture dossier.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                  filter === cat
                    ? 'border-[#00ff9d]/60 bg-[#00ff9d]/15 text-[#00ff9d]'
                    : 'border-slate-800 bg-[#0b0f17] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((project, idx) => {
            const isHeroSpan = filter === 'All' && idx === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onSelectProject(project.id)}
                className={`panel-surface group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl p-5 transition duration-200 hover:-translate-y-1 hover:border-[#00ff9d]/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:p-6 ${
                  isHeroSpan ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-6' : ''
                }`}
              >
                {/* Visual Preview */}
                <div className={isHeroSpan ? 'min-w-0 lg:col-span-5 lg:flex lg:flex-col lg:justify-between' : 'min-w-0'}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                      {project.codeName}
                    </span>
                    <span className="rounded border border-slate-800 bg-[#070a10] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {project.category}
                    </span>
                  </div>
                  <ProjectVisual type={project.visualType} />

                  {/* Compact Key Metrics */}
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded border border-slate-800/90 bg-[#070b12] px-2.5 py-1.5"
                      >
                        <div className="font-mono text-[10px] text-slate-500">{m.label}</div>
                        <div className="font-mono text-xs font-semibold text-[#00ff9d]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`mt-5 flex min-w-0 flex-col justify-between ${
                    isHeroSpan ? 'lg:col-span-7 lg:mt-0' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white transition group-hover:text-[#00ff9d] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-slate-400">
                          {project.subtitle}
                        </p>
                      </div>
                      <span
                        className="rounded-lg border border-slate-800 bg-[#070a10] p-2 text-slate-400 transition group-hover:border-[#00ff9d]/40 group-hover:text-[#00ff9d]"
                        title="Open project details"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-300 sm:text-sm">
                      {project.highlights.slice(0, isHeroSpan ? 4 : 3).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Action Buttons */}
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-800 bg-[#070b12] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#00ff9d]/40 bg-[#00ff9d]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#00ff9d] transition hover:bg-[#00ff9d]/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#070a10] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                            <Lock className="h-3 w-3 text-slate-500" />
                            <span>{project.availabilityNote}</span>
                          </span>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0b0f17] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-xs text-sky-400 group-hover:underline">
                        <span>Inspect specs</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expanded Project Dossier Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => onSelectProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0b0f17] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
                  <Layers className="h-3.5 w-3.5 text-[#00ff9d]" />
                  <span>{activeProject.codeName}</span>
                  <span className="text-slate-600">|</span>
                  <span>{activeProject.category}</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="rounded-lg border border-slate-800 bg-[#070a10] p-2 text-slate-400 hover:text-white"
                aria-label="Close project modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual type={activeProject.visualType} />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-slate-800 bg-[#070b12] p-3"
                  >
                    <div className="font-mono text-[10px] uppercase text-slate-500">{m.label}</div>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#00ff9d]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Architecture Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {activeProject.longDescription}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Technical Achievements
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                  {activeProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00ff9d]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#070b12] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap gap-3">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#00ff9d] px-4 py-2 font-mono text-xs font-semibold text-[#05070b] transition hover:bg-[#34ffb0]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Live Site ({activeProject.liveUrl.replace('https://', '')})</span>
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#070a10] px-4 py-2 font-mono text-xs text-slate-200 hover:border-sky-400"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>View Source</span>
                    </a>
                  )}
                  {!activeProject.liveUrl && !activeProject.githubUrl && (
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                      <Lock className="h-3.5 w-3.5 text-slate-500" />
                      {activeProject.availabilityNote}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="rounded-lg border border-slate-800 px-4 py-2 font-mono text-xs text-slate-300 hover:bg-slate-800"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
