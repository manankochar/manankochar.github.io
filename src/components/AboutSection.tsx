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

          {/* Right: Animated Cartoon Nerd Developer at Futuristic AI Workstation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex min-w-0 flex-col gap-5 lg:col-span-5"
          >
            <div className="panel-surface relative overflow-hidden rounded-xl p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>WORKSTATION // NEURAL_LAB_01</span>
                <span className="inline-flex items-center gap-1.5 text-[#00ff9d]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00ff9d]" />
                  ONLINE
                </span>
              </div>

              <svg
                viewBox="0 0 420 260"
                className="w-full rounded-lg border border-slate-800/80 bg-[#05080f]"
                role="img"
                aria-label="Animated cartoon developer at a futuristic dual-monitor AI workstation"
              >
                <defs>
                  <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
                  </linearGradient>
                </defs>

                {/* Floating Code Glyphs */}
                <motion.text
                  x="26"
                  y="24"
                  fill="#00ff9d"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  animate={{ y: [24, 16, 24], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
                >
                  &lt;AI/&gt;
                </motion.text>
                <motion.text
                  x="374"
                  y="26"
                  fill="#38bdf8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  animate={{ y: [26, 18, 26], opacity: [0.35, 0.9, 0.35] }}
                  transition={{ repeat: Infinity, duration: 4.1, ease: 'easeInOut' }}
                >
                  {`{λ}`}
                </motion.text>

                {/* Desk surface */}
                <rect x="20" y="210" width="380" height="10" rx="3" fill="#162033" />
                <rect x="65" y="220" width="10" height="28" fill="#0f172a" />
                <rect x="345" y="220" width="10" height="28" fill="#0f172a" />

                {/* Left Monitor: YOLO Computer Vision HUD */}
                <rect x="28" y="40" width="154" height="114" rx="6" fill="#0b111e" stroke="#334155" strokeWidth="2" />
                <rect x="35" y="47" width="140" height="94" rx="3" fill="url(#screenGlow)" />
                <rect x="98" y="154" width="12" height="56" fill="#1e293b" />

                <text x="41" y="59" fill="#38bdf8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  YOLO12 // STREAM_04
                </text>
                <rect x="46" y="70" width="50" height="36" fill="none" stroke="#00ff9d" strokeWidth="1.4" strokeDasharray="3 2" />
                <rect x="46" y="62" width="44" height="8" fill="#00ff9d" />
                <text x="48" y="68.5" fill="#05070b" fontSize="6" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                  VESSEL 0.94
                </text>

                <rect x="110" y="88" width="50" height="32" fill="none" stroke="#a855f7" strokeWidth="1.4" />
                <rect x="110" y="80" width="46" height="8" fill="#a855f7" />
                <text x="112" y="86.5" fill="#ffffff" fontSize="5.8" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                  ANOMALY 0.89
                </text>

                {/* Animated Laser Scan Line on Left Monitor */}
                <motion.line
                  x1="36"
                  x2="174"
                  stroke="#00ff9d"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                  animate={{ y1: [52, 134, 52], y2: [52, 134, 52] }}
                  transition={{ repeat: Infinity, duration: 3.4, ease: 'linear' }}
                />

                {/* Right Monitor: RAG Vector Graph */}
                <rect x="236" y="34" width="158" height="120" rx="6" fill="#0b111e" stroke="#334155" strokeWidth="2" />
                <rect x="243" y="41" width="144" height="100" rx="3" fill="#070b14" />
                <rect x="309" y="154" width="12" height="56" fill="#1e293b" />

                <text x="250" y="53" fill="#00ff9d" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  RAG_PIPELINE // FAISS
                </text>
                <line x1="266" y1="76" x2="314" y2="90" stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" />
                <line x1="266" y1="108" x2="314" y2="90" stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" />
                <line x1="314" y1="90" x2="362" y2="76" stroke="#00ff9d" strokeWidth="1.4" opacity="0.8" />
                <line x1="314" y1="90" x2="362" y2="108" stroke="#a855f7" strokeWidth="1.2" opacity="0.7" />
                <circle cx="266" cy="76" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
                <circle cx="266" cy="108" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
                <motion.circle
                  cx="314"
                  cy="90"
                  r="8"
                  fill="#0f172a"
                  stroke="#00ff9d"
                  strokeWidth="2"
                  animate={{ r: [7.5, 9.5, 7.5] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                />
                <circle cx="362" cy="76" r="6" fill="#0f172a" stroke="#00ff9d" strokeWidth="1.4" />
                <circle cx="362" cy="108" r="6" fill="#0f172a" stroke="#a855f7" strokeWidth="1.4" />
                <text x="250" y="132" fill="#94a3b8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  &gt; top_k=4 :: 68ms | mistral
                </text>

                {/* Stylized Cartoon Nerd Developer Sitting at Center */}
                <motion.g
                  animate={{ y: [0, -2.5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                >
                  {/* Chair back */}
                  <rect x="176" y="132" width="68" height="72" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.6" />
                  {/* Hoodie torso */}
                  <path d="M174 210 C178 168 242 168 246 210 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
                  {/* Head */}
                  <circle cx="210" cy="134" r="22" fill="#f1c29b" />
                  {/* Hair */}
                  <path
                    d="M187 132 C188 112 204 106 216 108 C229 110 234 121 232 132 C226 121 215 118 206 119 C198 117 192 123 187 132 Z"
                    fill="#0b0f17"
                  />
                  {/* Headset */}
                  <path d="M186 135 C186 114 234 114 234 135" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
                  <rect x="182" y="128" width="6" height="15" rx="2.5" fill="#00ff9d" />
                  <rect x="232" y="128" width="6" height="15" rx="2.5" fill="#00ff9d" />

                  {/* Glowing Nerd Glasses */}
                  <rect x="192" y="128" width="15" height="11" rx="3" fill="#05070b" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect x="213" y="128" width="15" height="11" rx="3" fill="#05070b" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1="207" y1="133" x2="213" y2="133" stroke="#38bdf8" strokeWidth="1.5" />

                  {/* Blinking cyber eyes */}
                  <motion.circle
                    cx="199.5"
                    cy="133.5"
                    r="2"
                    fill="#00ff9d"
                    animate={{ scaleY: [1, 1, 0.1, 1] }}
                    transition={{ repeat: Infinity, duration: 4.2, times: [0, 0.92, 0.96, 1] }}
                  />
                  <motion.circle
                    cx="220.5"
                    cy="133.5"
                    r="2"
                    fill="#00ff9d"
                    animate={{ scaleY: [1, 1, 0.1, 1] }}
                    transition={{ repeat: Infinity, duration: 4.2, times: [0, 0.92, 0.96, 1] }}
                  />

                  {/* Typing hands */}
                  <motion.circle
                    cx="188"
                    cy="204"
                    r="5.5"
                    fill="#f1c29b"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 0.35 }}
                  />
                  <motion.circle
                    cx="232"
                    cy="204"
                    r="5.5"
                    fill="#f1c29b"
                    animate={{ y: [-3, 0, -3] }}
                    transition={{ repeat: Infinity, duration: 0.35 }}
                  />
                </motion.g>

                {/* Glowing Mechanical Keyboard */}
                <rect x="172" y="203" width="76" height="7" rx="2" fill="#0f172a" stroke="#00ff9d" strokeWidth="1.1" />

                {/* Coffee Mug + Animated Steam */}
                <rect x="336" y="190" width="22" height="20" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
                <path d="M358 195 C365 195 365 205 358 205" fill="none" stroke="#475569" strokeWidth="1.5" />
                <motion.path
                  d="M343 184 Q345 178 343 174"
                  fill="none"
                  stroke="#00ff9d"
                  strokeWidth="1.2"
                  animate={{ y: [0, -4, 0], opacity: [0.3, 0.9, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2.1 }}
                />
                <motion.path
                  d="M350 184 Q352 178 350 174"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                  animate={{ y: [0, -4, 0], opacity: [0.3, 0.9, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: 0.4 }}
                />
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
