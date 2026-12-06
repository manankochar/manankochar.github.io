import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function EducationCertsSection() {
  return (
    <section id="education" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Education Minimal Timeline */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              // 07. ACADEMIC FOUNDATION
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Education
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative mt-8 border-l-2 border-slate-800 pl-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-[#00ff9d] bg-[#05070b]"
              />
              <div className="panel-surface rounded-xl p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#00ff9d]">
                    <GraduationCap className="h-4 w-4" />
                    UNDERGRADUATE
                  </span>
                  <span className="text-slate-400">{EDUCATION.period}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-sky-300">
                  {EDUCATION.institution}
                </p>
                <p className="mt-1 text-xs text-slate-400">{EDUCATION.affiliation}</p>

                <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  <span>{EDUCATION.location}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
              // 08. CREDENTIALS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Certifications
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="panel-surface flex flex-col justify-between gap-4 rounded-xl p-5 transition hover:border-purple-400/40 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-sky-400">
                          {cert.issuer}
                        </span>
                        {cert.distinction && (
                          <span className="rounded border border-[#00ff9d]/40 bg-[#00ff9d]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#00ff9d]">
                            {cert.distinction}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-400">{cert.domain}</p>
                    </div>
                  </div>

                  <span className="shrink-0 self-start rounded border border-slate-800 bg-[#070b12] px-3 py-1 font-mono text-xs text-slate-300 sm:self-center">
                    {cert.date}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
