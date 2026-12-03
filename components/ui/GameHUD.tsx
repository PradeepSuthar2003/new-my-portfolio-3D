'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';
import { WorldNavigation } from './WorldNavigation';
import { MiniMap } from './MiniMap';
import { InteractionPrompt } from './InteractionPrompt';
import { InformationPanel } from './InformationPanel';
import { MobileControls } from './MobileControls';
import { ResumeSheet } from './ResumeSheet';

export function GameHUD() {
  const hasStarted = useWorldStore((s) => s.hasStarted);
  const showControlsHelp = useWorldStore((s) => s.showControlsHelp);
  const setShowControlsHelp = useWorldStore((s) => s.setShowControlsHelp);

  return (
    <>
      {hasStarted && (
        <>
          <WorldNavigation />
          <div className="fixed right-4 bottom-4 z-20">
            <MiniMap />
          </div>
          <InteractionPrompt />
          <MobileControls />
        </>
      )}

      <InformationPanel />
      <ResumeSheet />

      {/* Controls Help Modal */}
      <AnimatePresence>
        {showControlsHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowControlsHelp(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-white/20 bg-slate-900/90 p-6 text-white shadow-2xl backdrop-blur-xl"
            >
              <button
                onClick={() => setShowControlsHelp(false)}
                aria-label="Close help"
                className="absolute top-4 right-4 rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="text-lg font-bold">Explorer Controls</h3>
              <div className="mt-4 space-y-2.5 text-sm text-slate-300">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Move</span>
                  <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs text-white">
                    W A S D / Arrows
                  </kbd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Run</span>
                  <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs text-white">
                    Shift
                  </kbd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Jump</span>
                  <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs text-white">
                    Space
                  </kbd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Interact / Explore</span>
                  <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs text-white">
                    E or Click Crystal
                  </kbd>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Rotate Camera</span>
                  <span className="text-xs text-sky-300">Mouse Drag</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Zoom Camera</span>
                  <span className="text-xs text-sky-300">Scroll Wheel</span>
                </div>
                <div className="flex justify-between">
                  <span>Close Panel</span>
                  <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs text-white">
                    ESC
                  </kbd>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
