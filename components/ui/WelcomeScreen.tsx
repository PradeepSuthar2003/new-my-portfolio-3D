'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Gamepad2,
  MapPin,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';
import { resumeData } from '@/data/resume';
import { playInteractSound } from '@/utils/sound';

export function WelcomeScreen() {
  const hasStarted = useWorldStore((s) => s.hasStarted);
  const setHasStarted = useWorldStore((s) => s.setHasStarted);

  const handleStart = () => {
    playInteractSound();
    setHasStarted(true);
  };

  return (
    <AnimatePresence>
      {!hasStarted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-[3px]"
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="w-full max-w-2xl rounded-3xl border border-white/20 bg-slate-900/75 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-9"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive 3D Resume Adventure
            </div>

            <h1 className="mt-4 bg-gradient-to-r from-white via-sky-200 to-emerald-200 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              {resumeData.personal.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm font-medium text-sky-300 sm:text-base">
              <span>{resumeData.personal.title}</span>
              <span className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-4 w-4 text-rose-400" />
                {resumeData.personal.location}
              </span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              &ldquo;Welcome to my world. Explore my journey, discover my
              skills, and see what I&apos;ve built.&rdquo;
            </p>

            {/* Controls Guide */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <kbd className="rounded-md bg-white/15 px-2 py-1 font-mono font-semibold text-white">
                  WASD
                </kbd>
                <span>Move / Arrows</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="rounded-md bg-white/15 px-2 py-1 font-mono font-semibold text-white">
                  Shift
                </kbd>
                <span>Run Faster</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="rounded-md bg-white/15 px-2 py-1 font-mono font-semibold text-white">
                  Space
                </kbd>
                <span>Jump</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="rounded-md bg-white/15 px-2 py-1 font-mono font-semibold text-white">
                  E
                </kbd>
                <span>Explore / Interact</span>
              </div>
              <div className="flex items-center gap-2">
                <MousePointerClick className="h-4 w-4 text-sky-300" />
                <span>Drag to Rotate Cam</span>
              </div>
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-4 w-4 text-emerald-300" />
                <span>Touch Joystick (Mobile)</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={handleStart}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
              >
                <Compass className="h-5 w-5 transition-transform group-hover:rotate-45" />
                Start Exploring
              </button>

              <p className="text-xs text-slate-400">
                7 Islands • Dynamic Day &amp; Night Cycle
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
