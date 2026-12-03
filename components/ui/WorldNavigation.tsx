'use client';

import { useState } from 'react';
import {
  Building2,
  Compass,
  Download,
  GraduationCap,
  HelpCircle,
  Home,
  Mail,
  Moon,
  Pause,
  Play,
  Rocket,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { WORLD_ZONES, ZoneId } from '@/data/worldLocations';
import { getDayPhase, useWorldStore } from '@/store/worldStore';

const ZONE_ICONS: Record<ZoneId, React.ReactNode> = {
  home: <Home className="h-3.5 w-3.5" />,
  experience: <Building2 className="h-3.5 w-3.5" />,
  skills: <Sparkles className="h-3.5 w-3.5" />,
  projects: <Rocket className="h-3.5 w-3.5" />,
  education: <GraduationCap className="h-3.5 w-3.5" />,
  achievements: <Trophy className="h-3.5 w-3.5" />,
  contact: <Mail className="h-3.5 w-3.5" />,
};

export function WorldNavigation() {
  const [navOpen, setNavOpen] = useState(false);

  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const autoCycle = useWorldStore((s) => s.autoCycle);
  const isCyclePaused = useWorldStore((s) => s.isCyclePaused);
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const currentZone = useWorldStore((s) => s.currentZone);
  const discoveredTargets = useWorldStore((s) => s.discoveredTargets);

  const setPresetTime = useWorldStore((s) => s.setPresetTime);
  const setAutoCycle = useWorldStore((s) => s.setAutoCycle);
  const toggleCyclePaused = useWorldStore((s) => s.toggleCyclePaused);
  const toggleSound = useWorldStore((s) => s.toggleSound);
  const teleportToZone = useWorldStore((s) => s.teleportToZone);
  const setShowControlsHelp = useWorldStore((s) => s.setShowControlsHelp);
  const setShowResumeSheet = useWorldStore((s) => s.setShowResumeSheet);

  const phase = getDayPhase(timeOfDay);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-col gap-2 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Left: Brand & Current Zone */}
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/75 px-3.5 py-2 text-white shadow-xl backdrop-blur-xl">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-slate-950 font-extrabold text-sm">
            PS
          </div>
          <div className="leading-tight">
            <div className="text-xs font-bold sm:text-sm">Pradeep Suthar</div>
            <div className="text-[11px] text-sky-300">
              {WORLD_ZONES.find((z) => z.id === currentZone)?.name ||
                'Exploring Archipelago'}
            </div>
          </div>
          <span className="ml-2 hidden rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 md:inline-block">
            {discoveredTargets.length}/16 Explored
          </span>
        </div>

        {/* Right: Controls, Day/Night, Resume, Quick Teleport */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Day/Night Cycle Controls */}
          <div className="flex items-center gap-1 rounded-2xl border border-white/15 bg-slate-900/75 p-1 text-white shadow-xl backdrop-blur-xl">
            <button
              onClick={() => setPresetTime('morning')}
              title="Morning"
              className={`rounded-xl p-1.5 transition ${
                !autoCycle && phase === 'morning'
                  ? 'bg-amber-400/25 text-amber-300'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sunrise className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPresetTime('afternoon')}
              title="Day"
              className={`rounded-xl p-1.5 transition ${
                !autoCycle && phase === 'afternoon'
                  ? 'bg-sky-400/25 text-sky-300'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPresetTime('sunset')}
              title="Sunset"
              className={`rounded-xl p-1.5 transition ${
                !autoCycle && phase === 'sunset'
                  ? 'bg-rose-400/25 text-rose-300'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sunset className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPresetTime('night')}
              title="Night"
              className={`rounded-xl p-1.5 transition ${
                !autoCycle && phase === 'night'
                  ? 'bg-indigo-400/25 text-indigo-300'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Moon className="h-4 w-4" />
            </button>

            <div className="mx-0.5 h-4 w-px bg-white/15" />

            <button
              onClick={() => {
                if (!autoCycle) {
                  setAutoCycle(true);
                } else {
                  toggleCyclePaused();
                }
              }}
              title={
                !autoCycle
                  ? 'Enable Auto Day/Night Cycle'
                  : isCyclePaused
                  ? 'Resume Cycle'
                  : 'Pause Cycle'
              }
              className={`flex items-center gap-1 rounded-xl px-2 py-1 text-[11px] font-semibold transition ${
                autoCycle && !isCyclePaused
                  ? 'bg-emerald-500/25 text-emerald-300'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {autoCycle && !isCyclePaused ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Auto</span>
            </button>
          </div>

          {/* Quick Teleport Menu Toggle */}
          <button
            onClick={() => setNavOpen((v) => !v)}
            className={`flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-semibold shadow-xl backdrop-blur-xl transition ${
              navOpen
                ? 'border-sky-400/50 bg-sky-500/25 text-sky-200'
                : 'border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/80'
            }`}
          >
            <Compass className="h-4 w-4 text-sky-300" />
            <span>Islands</span>
          </button>

          {/* Resume Button */}
          <button
            onClick={() => setShowResumeSheet(true)}
            className="flex items-center gap-1.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/20 px-3 py-2 text-xs font-semibold text-emerald-200 shadow-xl backdrop-blur-xl transition hover:bg-emerald-500/30"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Resume</span>
          </button>

          {/* Contact Shortcut */}
          <button
            onClick={() => teleportToZone('contact')}
            title="Teleport to Contact Island"
            className="flex items-center justify-center rounded-2xl border border-white/15 bg-slate-900/75 p-2 text-rose-300 shadow-xl backdrop-blur-xl transition hover:bg-white/15"
          >
            <Mail className="h-4 w-4" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
            className="flex items-center justify-center rounded-2xl border border-white/15 bg-slate-900/75 p-2 text-slate-200 shadow-xl backdrop-blur-xl transition hover:bg-white/15"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-sky-300" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {/* Help Toggle */}
          <button
            onClick={() => setShowControlsHelp(true)}
            title="Controls Guide"
            className="flex items-center justify-center rounded-2xl border border-white/15 bg-slate-900/75 p-2 text-slate-200 shadow-xl backdrop-blur-xl transition hover:bg-white/15"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Expandable Island Quick-Navigation Drawer */}
      {navOpen && (
        <div className="pointer-events-auto self-end rounded-2xl border border-white/15 bg-slate-900/85 p-2 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
            {WORLD_ZONES.map((zone) => {
              const active = currentZone === zone.id;
              return (
                <button
                  key={zone.id}
                  onClick={() => {
                    teleportToZone(zone.id);
                    setNavOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span style={{ color: zone.color }}>
                    {ZONE_ICONS[zone.id]}
                  </span>
                  <span>{zone.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
