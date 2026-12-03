'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';

export function LoadingScreen() {
  const isLoaded = useWorldStore((s) => s.isLoaded);
  const [progress, setProgress] = useState(12);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (isLoaded) return 100;
        return Math.min(prev + Math.random() * 16, 92);
      });
    }, 120);
    return () => clearInterval(interval);
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded && progress >= 100) {
      const timer = setTimeout(() => setVisible(false), 450);
      return () => clearTimeout(timer);
    }
  }, [isLoaded, progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-5 px-6 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/20 shadow-lg shadow-indigo-500/25">
              <Sparkles className="h-8 w-8 animate-pulse text-sky-300" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Pradeep Suthar
              </h1>
              <p className="mt-1 text-sm font-medium text-sky-300/90">
                Software Developer • Interactive 3D World
              </p>
            </div>

            <div className="w-64 overflow-hidden rounded-full bg-white/10 p-1">
              <motion.div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            <p className="text-xs tracking-wider text-slate-400 uppercase">
              Building Archipelago • {Math.round(progress)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
