import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareCode, Sparkles, X } from 'lucide-react';

type TechMove = 'idle' | 'glasses' | 'type' | 'coffee' | 'drone';

const MOVE_QUOTES: Record<TechMove, string> = {
  idle: 'Click me for a nerd tech move!',
  glasses: '*pushes glasses up* Actually, FAISS top-4 runs in <100ms.',
  type: 'git commit -m "shipped another AI pipeline"',
  coffee: '+100 Caffeine · Debugging accuracy restored.',
  drone: 'Deploying YOLOv12 naval surveillance drone...',
};

const MOVES: TechMove[] = ['glasses', 'type', 'coffee', 'drone'];

export function NerdCompanion() {
  const [minimized, setMinimized] = useState(false);
  const [move, setMove] = useState<TechMove>('idle');
  const [moveIdx, setMoveIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(false);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerNextMove = () => {
    const nextMove = MOVES[moveIdx % MOVES.length];
    setMoveIdx((i) => i + 1);
    setMove(nextMove);
    setShowBubble(true);

    window.setTimeout(() => {
      setMove((curr) => (curr === nextMove ? 'idle' : curr));
    }, 2400);
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Open mini developer companion"
        className="fixed bottom-6 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#00ff9d]/40 bg-[#0b0f17]/95 px-3.5 py-2 font-mono text-xs text-[#00ff9d] shadow-lg backdrop-blur transition hover:scale-105 sm:left-6"
      >
        <MessageSquareCode className="h-4 w-4" />
        <span>dev.bot</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
      {/* Speech Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={move}
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="max-w-[235px] rounded-xl border border-slate-700/90 bg-[#0b0f17]/95 px-3 py-2 font-mono text-[11px] leading-snug text-slate-200 shadow-2xl backdrop-blur"
          >
            <div className="mb-1 flex items-center justify-between gap-2 text-[10px] text-[#00ff9d]">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                <span>mini_manan.exe</span>
              </span>
              <button
                type="button"
                onClick={() => setShowBubble(false)}
                aria-label="Hide speech bubble"
                className="text-slate-500 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <p>{MOVE_QUOTES[move]}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Character Card */}
      <div className="relative flex items-end gap-1.5">
        <motion.button
          type="button"
          onClick={triggerNextMove}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={
            move === 'type'
              ? { y: [0, -3, 0, -3, 0] }
              : move === 'coffee'
              ? { rotate: [0, -4, 4, 0] }
              : { y: [0, -4, 0] }
          }
          transition={
            move === 'idle'
              ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
              : { duration: 0.45, repeat: move === 'type' ? 3 : 1 }
          }
          aria-label="Trigger developer nerd tech move"
          title="Click for a nerd tech move!"
          className="group relative flex h-[78px] w-[78px] items-center justify-center overflow-visible rounded-2xl border border-slate-700/90 bg-[#0b0f17]/95 p-1.5 shadow-[0_0_28px_rgba(0,255,157,0.16)] backdrop-blur transition hover:border-[#00ff9d]/70"
        >
          {/* Orbiting Mini Holo-Drone during 'drone' move */}
          {move === 'drone' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: [0, 34, 0, -34, 0],
                y: [-46, -54, -42, -54, -46],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex items-center gap-1 rounded-full border border-[#00ff9d] bg-[#05070b] px-1.5 py-0.5 font-mono text-[8px] text-[#00ff9d] shadow-[0_0_10px_#00ff9d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00ff9d]" />
                YOLO
              </div>
            </motion.div>
          )}

          {/* Stylized Cartoon Nerd Engineer SVG */}
          <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
            {/* Ambient halo */}
            <circle cx="40" cy="40" r="34" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />

            {/* Hoodie shoulders */}
            <path d="M16 70 C18 54 62 54 64 70 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
            {/* Hoodie strings */}
            <line x1="34" y1="58" x2="34" y2="68" stroke="#00ff9d" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="46" y1="58" x2="46" y2="68" stroke="#00ff9d" strokeWidth="1.4" strokeLinecap="round" />

            {/* Head */}
            <circle cx="40" cy="36" r="16" fill="#f1c29b" />
            {/* Messy coder hair */}
            <path
              d="M23 34 C23 20 34 15 44 17 C54 18 58 26 57 34 C53 27 45 24 38 25 C32 23 27 27 23 34 Z"
              fill="#0f172a"
            />
            <path d="M36 17 L41 12 L44 18" fill="#0f172a" />

            {/* Headphones */}
            <path d="M22 36 C22 21 58 21 58 36" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <rect x="19" y="31" width="5" height="12" rx="2" fill="#00ff9d" />
            <rect x="56" y="31" width="5" height="12" rx="2" fill="#00ff9d" />

            {/* Oversized Nerd Glasses */}
            <motion.g
              animate={move === 'glasses' ? { y: [-2, 0, -2, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <rect x="26" y="31" width="12" height="9" rx="2.5" fill="#05070b" fillOpacity="0.82" stroke="#38bdf8" strokeWidth="1.6" />
              <rect x="42" y="31" width="12" height="9" rx="2.5" fill="#05070b" fillOpacity="0.82" stroke="#38bdf8" strokeWidth="1.6" />
              <line x1="38" y1="35" x2="42" y2="35" stroke="#38bdf8" strokeWidth="1.6" />

              {/* Glowing Eyes / Lens Glint */}
              <motion.circle
                cx="32"
                cy="35.5"
                r="1.7"
                fill="#00ff9d"
                animate={{ scaleY: [1, 1, 0.1, 1] }}
                transition={{ repeat: Infinity, duration: 4, times: [0, 0.92, 0.96, 1] }}
              />
              <motion.circle
                cx="48"
                cy="35.5"
                r="1.7"
                fill="#00ff9d"
                animate={{ scaleY: [1, 1, 0.1, 1] }}
                transition={{ repeat: Infinity, duration: 4, times: [0, 0.92, 0.96, 1] }}
              />

              {/* Anime / Nerd glasses flash */}
              {move === 'glasses' && (
                <motion.path
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 14, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7, repeat: 2 }}
                  d="M28 32 L32 39"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </motion.g>

            {/* Smirk */}
            <path d="M35 45 Q40 48 45 44" fill="none" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />

            {/* Coffee Mug during 'coffee' move */}
            {move === 'coffee' && (
              <g>
                <rect x="52" y="50" width="12" height="12" rx="2" fill="#0f172a" stroke="#00ff9d" strokeWidth="1.4" />
                <path d="M64 53 C68 53 68 59 64 59" fill="none" stroke="#00ff9d" strokeWidth="1.4" />
                <motion.path
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  d="M56 47 Q58 43 56 40"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                />
              </g>
            )}

            {/* Floating code sparks during 'type' move */}
            {move === 'type' && (
              <motion.g
                animate={{ y: [0, -8], opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
              >
                <text x="14" y="20" fill="#00ff9d" fontSize="7" fontFamily="JetBrains Mono, monospace">&lt;/&gt;</text>
                <text x="58" y="22" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono, monospace">λ</text>
              </motion.g>
            )}
          </svg>
        </motion.button>

        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize developer companion"
          title="Minimize"
          className="rounded-full border border-slate-800 bg-[#0b0f17] p-1 text-slate-500 transition hover:border-slate-600 hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
