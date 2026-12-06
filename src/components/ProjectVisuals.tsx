import type { ProjectItem } from '../data/portfolioData';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'rag':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800/80 bg-[#05080f] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>PIPELINE // DOCTR_OCR -&gt; FAISS -&gt; OLLAMA</span>
            <span className="text-[#00ff9d]">LOCAL INFERENCE</span>
          </div>
          <svg viewBox="0 0 380 120" className="h-[118px] w-full" aria-hidden="true">
            {/* Connections */}
            <line x1="65" y1="60" x2="130" y2="60" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="185" y1="60" x2="245" y2="60" stroke="#00ff9d" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="300" y1="60" x2="342" y2="60" stroke="#a855f7" strokeWidth="1.5" />

            {/* Node 1: PDF + DOCTR */}
            <rect x="8" y="34" width="66" height="52" rx="6" fill="#0d1422" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="41" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="JetBrains Mono, monospace">DOCTR</text>
            <text x="41" y="70" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">90–95% OCR</text>

            {/* Node 2: MiniLM + FAISS */}
            <rect x="112" y="30" width="84" height="60" rx="6" fill="#0d1422" stroke="#00ff9d" strokeWidth="1.4" />
            <text x="154" y="53" textAnchor="middle" fill="#00ff9d" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono, monospace">FAISS</text>
            <text x="154" y="66" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono, monospace">MiniLM-L6-v2</text>
            <text x="154" y="79" textAnchor="middle" fill="#00ff9d" fontSize="7" fontFamily="JetBrains Mono, monospace">top-4 &lt;100ms</text>

            {/* Node 3: Mistral Ollama */}
            <rect x="234" y="34" width="82" height="52" rx="6" fill="#0d1422" stroke="#a855f7" strokeWidth="1.3" />
            <text x="275" y="55" textAnchor="middle" fill="#e9d5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">MISTRAL</text>
            <text x="275" y="69" textAnchor="middle" fill="#c084fc" fontSize="7" fontFamily="JetBrains Mono, monospace">Ollama · 3–5s</text>

            {/* Output */}
            <circle cx="354" cy="60" r="14" fill="#00ff9d" fillOpacity="0.14" stroke="#00ff9d" strokeWidth="1.4" />
            <text x="354" y="63" textAnchor="middle" fill="#00ff9d" fontSize="8" fontWeight="bold" fontFamily="JetBrains Mono, monospace">QA</text>
          </svg>
        </div>
      );

    case 'video':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800/80 bg-[#05080f] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>SURVEILLANCE_HUD // YOLOv8 + YOLO12</span>
            <span className="text-[#00ff9d]">● 8+ MODULES</span>
          </div>
          <svg viewBox="0 0 380 120" className="h-[118px] w-full" aria-hidden="true">
            {/* Grid background */}
            <rect x="4" y="4" width="372" height="112" rx="4" fill="#070d18" stroke="#1e293b" strokeWidth="1" />
            <line x1="4" y1="60" x2="376" y2="60" stroke="#0f172a" strokeWidth="1" />
            <line x1="190" y1="4" x2="190" y2="116" stroke="#0f172a" strokeWidth="1" />

            {/* Vessel Detection Box */}
            <rect x="28" y="26" width="112" height="68" fill="#00ff9d" fillOpacity="0.06" stroke="#00ff9d" strokeWidth="1.5" />
            <rect x="28" y="15" width="76" height="12" fill="#00ff9d" />
            <text x="32" y="24" fill="#05070b" fontSize="7.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
              VESSEL 0.96
            </text>

            {/* Intrusion Box */}
            <rect x="166" y="42" width="88" height="54" fill="#38bdf8" fillOpacity="0.06" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />
            <rect x="166" y="31" width="82" height="12" fill="#38bdf8" />
            <text x="170" y="40" fill="#05070b" fontSize="7.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
              INTRUSION 0.91
            </text>

            {/* Telemetry Side Panel */}
            <rect x="272" y="16" width="94" height="88" rx="4" fill="#0b1220" stroke="#1e293b" />
            <text x="280" y="32" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono, monospace">AUTH: JWT+RBAC</text>
            <text x="280" y="48" fill="#00ff9d" fontSize="7" fontFamily="JetBrains Mono, monospace">LOAD: LAZY</text>
            <text x="280" y="64" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">MODE: THREADED</text>
            <text x="280" y="80" fill="#c084fc" fontSize="7" fontFamily="JetBrains Mono, monospace">OUT: XLS / PDF</text>
          </svg>
        </div>
      );

    case 'scraper':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800/80 bg-[#05080f] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>ASYNC_OSINT // APSCHEDULER + FASTAPI</span>
            <span className="text-sky-400">NGINX + DOCKER</span>
          </div>
          <svg viewBox="0 0 380 120" className="h-[118px] w-full" aria-hidden="true">
            {/* Sources */}
            <rect x="10" y="16" width="82" height="26" rx="4" fill="#0d1422" stroke="#f43f5e" strokeWidth="1.1" />
            <text x="51" y="32" textAnchor="middle" fill="#fda4af" fontSize="8" fontFamily="JetBrains Mono, monospace">YouTube API</text>

            <rect x="10" y="50" width="82" height="26" rx="4" fill="#0d1422" stroke="#38bdf8" strokeWidth="1.1" />
            <text x="51" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono, monospace">Twitter / X</text>

            <rect x="10" y="84" width="82" height="26" rx="4" fill="#0d1422" stroke="#94a3b8" strokeWidth="1.1" />
            <text x="51" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono, monospace">Web Sources</text>

            {/* Arrows to FastAPI */}
            <path d="M92 29 L136 60 M92 63 L136 60 M92 97 L136 60" stroke="#38bdf8" strokeWidth="1.2" opacity="0.7" />

            {/* Core Worker */}
            <rect x="136" y="30" width="108" height="60" rx="6" fill="#0d1422" stroke="#00ff9d" strokeWidth="1.4" />
            <text x="190" y="51" textAnchor="middle" fill="#00ff9d" fontSize="8.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">FastAPI Worker</text>
            <text x="190" y="65" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontFamily="JetBrains Mono, monospace">Sentiment + Keywords</text>
            <text x="190" y="78" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">SQLAlchemy Async</text>

            {/* Export Bars */}
            <line x1="244" y1="60" x2="274" y2="60" stroke="#00ff9d" strokeWidth="1.3" />
            <rect x="274" y="18" width="96" height="84" rx="5" fill="#0b1220" stroke="#334155" />
            <rect x="286" y="66" width="12" height="24" rx="2" fill="#38bdf8" />
            <rect x="304" y="48" width="12" height="42" rx="2" fill="#00ff9d" />
            <rect x="322" y="56" width="12" height="34" rx="2" fill="#a855f7" />
            <rect x="340" y="40" width="12" height="50" rx="2" fill="#00ff9d" />
            <text x="322" y="32" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono, monospace">JSON / CSV</text>
          </svg>
        </div>
      );

    case 'collab':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800/80 bg-[#05080f] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>PLATFORM // COLLABORATIONWORLD.IN</span>
            <span className="text-purple-400">GEMINI OCR + MERN</span>
          </div>
          <svg viewBox="0 0 380 120" className="h-[118px] w-full" aria-hidden="true">
            <rect x="14" y="28" width="92" height="64" rx="6" fill="#0d1422" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="60" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">BRANDS</text>
            <text x="60" y="70" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">Product Catalog</text>

            <rect x="142" y="22" width="96" height="76" rx="6" fill="#0d1422" stroke="#a855f7" strokeWidth="1.5" />
            <text x="190" y="47" textAnchor="middle" fill="#d8b4fe" fontSize="8.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">AI MATCHER</text>
            <text x="190" y="63" textAnchor="middle" fill="#00ff9d" fontSize="7" fontFamily="JetBrains Mono, monospace">Gemini OCR</text>
            <text x="190" y="77" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Apps Script Sync</text>

            <rect x="274" y="28" width="92" height="64" rx="6" fill="#0d1422" stroke="#00ff9d" strokeWidth="1.2" />
            <text x="320" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">CREATORS</text>
            <text x="320" y="70" textAnchor="middle" fill="#00ff9d" fontSize="7" fontFamily="JetBrains Mono, monospace">Barter Campaigns</text>

            <line x1="106" y1="60" x2="142" y2="60" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="238" y1="60" x2="274" y2="60" stroke="#00ff9d" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'jewelz':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-slate-800/80 bg-[#05080f] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>STOREFRONT // REEVAJEWELZ.COM</span>
            <span className="text-amber-300">REACT + PHP/MYSQL</span>
          </div>
          <svg viewBox="0 0 380 120" className="h-[118px] w-full" aria-hidden="true">
            {/* Storefront cards */}
            <rect x="12" y="18" width="166" height="86" rx="5" fill="#0b111e" stroke="#334155" />
            <text x="24" y="34" fill="#fbbf24" fontSize="8" fontFamily="JetBrains Mono, monospace">CATALOG + WISHLIST</text>
            <rect x="24" y="42" width="42" height="48" rx="3" fill="#162033" stroke="#475569" />
            <rect x="74" y="42" width="42" height="48" rx="3" fill="#162033" stroke="#475569" />
            <rect x="124" y="42" width="42" height="48" rx="3" fill="#162033" stroke="#fbbf24" strokeOpacity="0.6" />

            <line x1="178" y1="60" x2="210" y2="60" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 2" />

            {/* Backend & Admin */}
            <rect x="210" y="18" width="156" height="38" rx="5" fill="#0d1422" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="288" y="35" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono, monospace">PHP REST APIs</text>
            <text x="288" y="48" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">MySQL / PDO Queries</text>

            <rect x="210" y="66" width="156" height="38" rx="5" fill="#0d1422" stroke="#00ff9d" strokeWidth="1.2" />
            <text x="288" y="83" textAnchor="middle" fill="#00ff9d" fontSize="8" fontFamily="JetBrains Mono, monospace">ADMIN PANEL</text>
            <text x="288" y="96" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Inventory &amp; Media CRUD</text>
          </svg>
        </div>
      );
  }
}
