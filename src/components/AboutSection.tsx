import { motion } from 'framer-motion';
import { Activity, MapPin, Shield, Terminal } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00ff9d]">
              // 01. SYSTEM DOSSIER
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400">
            cat ~/profile/readme.md
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Narrative & Technical Interests */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 space-y-6 lg:col-span-7"
          >
            <div className="panel-surface rounded-xl p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Terminal className="h-4 w-4 text-[#00ff9d]" />
                  <span>engineer_profile.txt</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                  <Shield className="h-3 w-3" />
                  WESEE – DRDO Intern Alum
                </span>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Technical Interests */}
              <div className="mt-7 border-t border-slate-800/80 pt-5">
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                  Technical Focus &amp; Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_CONTENT.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-slate-800 bg-[#070b12] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
                    >
                      # {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Developer Telemetry Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ABOUT_CONTENT.telemetryStats.map((stat) => (
                <div
                  key={stat.label}
                  className="panel-surface rounded-xl p-4 transition hover:-translate-y-0.5"
                >
                  <div className="font-display text-2xl font-bold text-[#00ff9d]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-200">{stat.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500">{stat.detail}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stylized AI Developer Workstation Schematic + Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex min-w-0 flex-col gap-5 lg:col-span-5"
          >
            {/* Interactive Vector AI Lab Workstation Graphic */}
            <div className="panel-surface relative overflow-hidden rounded-xl p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>WORKSTATION // NEURAL_LAB_01</span>
                <span className="text-[#00ff9d]">ONLINE</span>
              </div>

              <svg
                viewBox="0 0 420 250"
                className="w-full rounded-lg border border-slate-800/80 bg-[#05080f]"
                role="img"
                aria-label="Stylized dual-monitor AI engineering workstation showing computer vision bounding boxes and RAG pipeline nodes"
              >
                <defs>
                  <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
                  </linearGradient>
                </defs>

                {/* Desk surface */}
                <rect x="20" y="205" width="380" height="10" rx="3" fill="#162033" />
                <rect x="65" y="215" width="10" height="28" fill="#0f172a" />
                <rect x="345" y="215" width="10" height="28" fill="#0f172a" />

                {/* Left Monitor: YOLO Computer Vision HUD */}
                <rect x="34" y="42" width="166" height="122" rx="6" fill="#0b111e" stroke="#334155" strokeWidth="2" />
                <rect x="42" y="50" width="150" height="100" rx="3" fill="url(#screenGlow)" />
                {/* Stand */}
                <rect x="110" y="164" width="14" height="41" fill="#1e293b" />
                <rect x="92" y="198" width="50" height="7" rx="2" fill="#334155" />

                {/* YOLO Bounding Boxes */}
                <text x="48" y="63" fill="#38bdf8" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  YOLO12 // STREAM_04
                </text>
                <rect x="56" y="75" width="54" height="40" fill="none" stroke="#00ff9d" strokeWidth="1.5" strokeDasharray="3 2" />
                <rect x="56" y="67" width="46" height="9" fill="#00ff9d" />
                <text x="58" y="74" fill="#05070b" fontSize="6.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                  VESSEL 0.94
                </text>

                <rect x="124" y="96" width="52" height="36" fill="none" stroke="#a855f7" strokeWidth="1.5" />
                <rect x="124" y="88" width="48" height="9" fill="#a855f7" />
                <text x="126" y="95" fill="#ffffff" fontSize="6" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                  ANOMALY 0.89
                </text>
                <line x1="48" y1="140" x2="184" y2="140" stroke="#1e293b" strokeWidth="1" />
                <circle cx="52" cy="145" r="2.5" fill="#00ff9d" />
                <text x="59" y="147" fill="#94a3b8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  FPS: 30.0 | RBAC: ACTIVE
                </text>

                {/* Right Monitor: RAG Vector Graph + Terminal */}
                <rect x="218" y="32" width="170" height="132" rx="6" fill="#0b111e" stroke="#334155" strokeWidth="2" />
                <rect x="226" y="40" width="154" height="110" rx="3" fill="#070b14" />
                <rect x="296" y="164" width="14" height="41" fill="#1e293b" />
                <rect x="278" y="198" width="50" height="7" rx="2" fill="#334155" />

                <text x="234" y="53" fill="#00ff9d" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  RAG_PIPELINE // FAISS
                </text>
                {/* Neural connections */}
                <line x1="252" y1="78" x2="300" y2="92" stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" />
                <line x1="252" y1="112" x2="300" y2="92" stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" />
                <line x1="300" y1="92" x2="352" y2="78" stroke="#00ff9d" strokeWidth="1.4" opacity="0.8" />
                <line x1="300" y1="92" x2="352" y2="114" stroke="#a855f7" strokeWidth="1.2" opacity="0.7" />
                <circle cx="252" cy="78" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                <circle cx="252" cy="112" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                <circle cx="300" cy="92" r="9" fill="#0f172a" stroke="#00ff9d" strokeWidth="2" />
                <circle cx="352" cy="78" r="7" fill="#0f172a" stroke="#00ff9d" strokeWidth="1.5" />
                <circle cx="352" cy="114" r="7" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
                <text x="234" y="138" fill="#94a3b8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  &gt; top_k=4 :: 68ms | mistral
                </text>

                {/* Keyboard & Mug */}
                <rect x="148" y="194" width="110" height="7" rx="2" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <rect x="330" y="185" width="22" height="20" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
                <path d="M352 190 C359 190 359 200 352 200" fill="none" stroke="#475569" strokeWidth="1.5" />
                <path d="M337 179 Q339 174 337 170" fill="none" stroke="#00ff9d" strokeWidth="1" opacity="0.5" />
                <path d="M344 179 Q346 174 344 170" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.5" />
              </svg>
            </div>

            {/* Live Environment Metadata Card */}
            <div className="panel-surface rounded-xl p-5 font-mono text-xs">
              <div className="mb-3 flex items-center gap-2 text-slate-300">
                <Activity className="h-4 w-4 text-[#00ff9d]" />
                <span className="font-semibold uppercase tracking-wider">Runtime Metadata</span>
              </div>
              <div className="space-y-2.5 text-slate-400">
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2">
                  <span>location</span>
                  <span className="inline-flex items-center gap-1 text-slate-200">
                    <MapPin className="h-3 w-3 text-sky-400" />
                    {PROFILE.location}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2">
                  <span>education</span>
                  <span className="text-slate-200">B.Tech CSE (2023–2027)</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-2">
                  <span>primary_stack</span>
                  <span className="text-sky-300">Python · FastAPI · React · Docker</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>availability</span>
                  <span className="text-[#00ff9d]">● {PROFILE.statusText}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
