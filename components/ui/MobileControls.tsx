'use client';

import { useRef, useState } from 'react';
import { ArrowUp, RotateCw, Zap } from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';

export function MobileControls() {
  const hasStarted = useWorldStore((s) => s.hasStarted);
  const activeTarget = useWorldStore((s) => s.activeTarget);
  const setMobileInput = useWorldStore((s) => s.setMobileInput);
  const addCameraYawDelta = useWorldStore((s) => s.addCameraYawDelta);

  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [running, setRunning] = useState(false);
  const centerRef = useRef<{ x: number; y: number } | null>(null);

  if (!hasStarted || activeTarget) return null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!centerRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const maxR = 38;
    const dx = touch.clientX - centerRef.current.x;
    const dy = touch.clientY - centerRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * clamped;
    const ky = Math.sin(angle) * clamped;
    setKnob({ x: kx, y: ky });
    setMobileInput({ x: kx / maxR, y: ky / maxR });
  };

  const handleTouchEnd = () => {
    setKnob({ x: 0, y: 0 });
    setMobileInput({ x: 0, y: 0 });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex items-end justify-between px-4 md:hidden">
      {/* Virtual Joystick */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="pointer-events-auto relative flex h-28 w-28 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/55 backdrop-blur-md"
      >
        <div
          className="h-12 w-12 rounded-full bg-white/80 shadow-lg"
          style={{
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
        />
      </div>

      {/* Action Buttons */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <button
          onClick={() => addCameraYawDelta(0.45)}
          aria-label="Rotate camera"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-slate-900/65 text-white backdrop-blur-md active:scale-95"
        >
          <RotateCw className="h-5 w-5" />
        </button>

        <button
          onClick={() => {
            const next = !running;
            setRunning(next);
            setMobileInput({ run: next });
          }}
          aria-label="Toggle run"
          className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md active:scale-95 ${
            running
              ? 'border-amber-400 bg-amber-500/40 text-amber-200'
              : 'border-white/20 bg-slate-900/65 text-white'
          }`}
        >
          <Zap className="h-5 w-5" />
        </button>

        <button
          onClick={() => setMobileInput({ jump: true })}
          aria-label="Jump"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/35 text-white shadow-lg backdrop-blur-md active:scale-95"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
