'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';
import { playInteractSound } from '@/utils/sound';

export function InteractionPrompt() {
  const hasStarted = useWorldStore((s) => s.hasStarted);
  const nearbyTarget = useWorldStore((s) => s.nearbyTarget);
  const activeTarget = useWorldStore((s) => s.activeTarget);
  const openTarget = useWorldStore((s) => s.openTarget);

  const visible = hasStarted && Boolean(nearbyTarget) && !activeTarget;

  return (
    <AnimatePresence>
      {visible && nearbyTarget && (
        <motion.div
          initial={{ y: 18, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 12, opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-24 left-1/2 z-20 -translate-x-1/2 sm:bottom-10"
        >
          <button
            onClick={() => {
              playInteractSound();
              openTarget(nearbyTarget);
            }}
            className="flex items-center gap-3 rounded-2xl border border-amber-300/40 bg-slate-900/80 px-5 py-3 text-white shadow-xl backdrop-blur-xl transition hover:scale-105 hover:border-amber-300/80"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400 font-mono text-sm font-bold text-slate-950">
              E
            </span>
            <div className="text-left">
              <div className="flex items-center gap-1.5 text-sm font-bold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Press E to Explore
              </div>
              <div className="text-xs text-slate-300">
                {nearbyTarget.title}
              </div>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
