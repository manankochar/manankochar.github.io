import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BootLoaderProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  '[0.004] INIT kernel::manan_kochar_hq (v2.6.0-ai)',
  '[0.128] MOUNT /dev/wesee-drdo -> cv_yolo_ocr_rag [OK]',
  '[0.291] LOAD neural_modules: torch, faiss, langchain, fastapi [OK]',
  '[0.460] CONNECT telemetry://github.com/manankochar [READY]',
  '[0.620] STATUS: ● Open to Opportunities // New Delhi, IN',
];

export function BootLoader({ onComplete }: BootLoaderProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyBooted = sessionStorage.getItem('mk_booted') === '1';

    if (prefersReduced || alreadyBooted) {
      onComplete();
      return;
    }

    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(idx + 1);
        }, idx * 120),
      );
    });

    timers.push(
      window.setTimeout(() => {
        sessionStorage.setItem('mk_booted', '1');
        setDone(true);
        window.setTimeout(onComplete, 260);
      }, 860),
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const skipBoot = () => {
    sessionStorage.setItem('mk_booted', '1');
    setDone(true);
    onComplete();
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070b] px-6"
          role="status"
          aria-label="Initializing portfolio"
        >
          <div className="w-full max-w-xl rounded-lg border border-slate-800 bg-[#0b0f17] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9d]/90" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  boot://manan.kochar.sys
                </span>
              </div>
              <button
                type="button"
                onClick={skipBoot}
                className="font-mono text-xs text-slate-400 transition hover:text-[#00ff9d]"
              >
                [skip]
              </button>
            </div>

            <div className="space-y-1.5 font-mono text-xs sm:text-sm">
              {BOOT_LINES.slice(0, visibleLines).map((line, idx) => (
                <div
                  key={line}
                  className={
                    idx === BOOT_LINES.length - 1
                      ? 'text-[#00ff9d]'
                      : 'text-slate-300'
                  }
                >
                  {line}
                </div>
              ))}
              <div className="flex items-center gap-1 pt-1 text-sky-400">
                <span>$ launch_interface</span>
                <span className="inline-block h-4 w-2 bg-[#00ff9d] animate-cursor" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
