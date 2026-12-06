import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    note: string;
    related: string[];
    category: string;
  } | null>(null);

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
              // 04. TECH STACK &amp; CAPABILITIES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Arsenal
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Hover or tap any technology node to inspect how it connects across my AI, backend, and full-stack systems.
            </p>
          </div>

          {/* Live Inspector Pill */}
          <div className="panel-surface flex min-h-[54px] max-w-md items-center gap-3 rounded-xl px-4 py-2.5">
            <Cpu className="h-4 w-4 shrink-0 text-[#00ff9d]" />
            {hoveredSkill ? (
              <div className="text-xs">
                <div className="font-mono font-semibold text-[#00ff9d]">
                  {hoveredSkill.name}{' '}
                  <span className="text-slate-500">· {hoveredSkill.category}</span>
                </div>
                <div className="text-slate-300">{hoveredSkill.note}</div>
              </div>
            ) : (
              <div className="font-mono text-xs text-slate-400">
                Hover a skill node to inspect production usage &amp; dependencies
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${
              activeCategory === 'all'
                ? 'border-[#00ff9d]/60 bg-[#00ff9d]/15 text-[#00ff9d]'
                : 'border-slate-800 bg-[#0b0f17] text-slate-400 hover:text-slate-200'
            }`}
          >
            All Domains ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                activeCategory === cat.id
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-300'
                  : 'border-slate-800 bg-[#0b0f17] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categorized Constellation Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`panel-surface flex flex-col justify-between rounded-xl p-5 sm:p-6 ${
                cat.id === 'ai-ml' && activeCategory === 'all' ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                    {cat.code}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-slate-600" />
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {cat.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isSelf = hoveredSkill?.name === skill.name;
                    const isRelated = hoveredSkill?.related.includes(skill.name);
                    const dimmed = Boolean(hoveredSkill && !isSelf && !isRelated);

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() =>
                          setHoveredSkill({
                            name: skill.name,
                            note: skill.note,
                            related: skill.related ?? [],
                            category: cat.title,
                          })
                        }
                        onFocus={() =>
                          setHoveredSkill({
                            name: skill.name,
                            note: skill.note,
                            related: skill.related ?? [],
                            category: cat.title,
                          })
                        }
                        onClick={() =>
                          setHoveredSkill({
                            name: skill.name,
                            note: skill.note,
                            related: skill.related ?? [],
                            category: cat.title,
                          })
                        }
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`rounded-md border px-3 py-1.5 font-mono text-xs transition duration-150 ${
                          isSelf
                            ? 'border-[#00ff9d] bg-[#00ff9d]/15 text-[#00ff9d] shadow-[0_0_16px_rgba(0,255,157,0.2)]'
                            : isRelated
                            ? 'border-sky-400/70 bg-sky-500/15 text-sky-300'
                            : dimmed
                            ? 'border-slate-800/60 bg-[#070a10] text-slate-500'
                            : 'border-slate-800 bg-[#070b12] text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
