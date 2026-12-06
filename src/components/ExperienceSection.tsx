import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin, ShieldCheck } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              // 02. EXECUTION LOG
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experience Timeline
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Click or hover any node to inspect architecture &amp; stack
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Base track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-slate-800 sm:left-[15px]"
          />
          {/* Scroll-animated glowing beam */}
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute left-[11px] top-2 w-[2px] origin-top bg-gradient-to-b from-[#00ff9d] via-sky-400 to-purple-500 shadow-[0_0_12px_rgba(0,255,157,0.45)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = expandedId === exp.id;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  onMouseEnter={() => setExpandedId(exp.id)}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 transition sm:-left-[34px] sm:h-5 sm:w-5 ${
                      isExpanded
                        ? 'border-[#00ff9d] bg-[#05070b] shadow-[0_0_14px_rgba(0,255,157,0.65)]'
                        : 'border-slate-600 bg-[#0b0f17]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isExpanded ? 'bg-[#00ff9d]' : 'bg-slate-500'
                      }`}
                    />
                  </span>

                  {/* Card */}
                  <div
                    onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedId(isExpanded ? '' : exp.id);
                      }
                    }}
                    aria-expanded={isExpanded}
                    className={`panel-surface cursor-pointer rounded-xl p-5 transition duration-200 sm:p-6 ${
                      isExpanded
                        ? 'border-[#00ff9d]/40 shadow-[0_0_32px_rgba(0,255,157,0.06)]'
                        : 'hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00ff9d]">
                            {exp.badge}
                          </span>
                          <span className="rounded border border-slate-800 bg-[#070a10] px-2 py-0.5 font-mono text-[10px] text-sky-300">
                            {exp.impactTag}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                          <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
                            {idx === 0 ? (
                              <ShieldCheck className="h-4 w-4 text-[#00ff9d]" />
                            ) : (
                              <Briefcase className="h-4 w-4 text-sky-400" />
                            )}
                            {exp.company}
                          </span>
                          {exp.organizationNote && (
                            <span className="text-xs text-slate-400">
                              ({exp.organizationNote})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                        <div className="flex flex-col items-start gap-1 font-mono text-xs text-slate-400 sm:items-end">
                          <span className="inline-flex items-center gap-1.5 text-slate-200">
                            <Calendar className="h-3.5 w-3.5 text-[#00ff9d]" />
                            {exp.period}
                          </span>
                          {exp.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-sky-400" />
                              {exp.location}
                            </span>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          {isExpanded ? (
                            <>
                              collapse <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              inspect <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">{exp.summary}</p>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.22 }}
                        className="mt-5 border-t border-slate-800/80 pt-5"
                      >
                        <ul className="space-y-2 text-sm text-slate-300">
                          {exp.highlights.map((bullet, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00ff9d]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-slate-800 bg-[#070b12] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
