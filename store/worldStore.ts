import { create } from 'zustand';
import { InteractiveTarget, WORLD_ZONES, ZoneId } from '@/data/worldLocations';

export type DayPhase = 'morning' | 'afternoon' | 'sunset' | 'night';

export function getDayPhase(t: number): DayPhase {
  const norm = ((t % 1) + 1) % 1;
  if (norm < 0.25) return 'morning';
  if (norm < 0.56) return 'afternoon';
  if (norm < 0.76) return 'sunset';
  return 'night';
}

interface MobileInputState {
  x: number;
  y: number;
  run: boolean;
  jump: boolean;
}

interface WorldState {
  hasStarted: boolean;
  isLoaded: boolean;
  timeOfDay: number;
  autoCycle: boolean;
  isCyclePaused: boolean;
  soundEnabled: boolean;
  playerPosition: [number, number, number];
  playerRotation: number;
  teleportTarget: [number, number, number] | null;
  currentZone: ZoneId | null;
  nearbyTarget: InteractiveTarget | null;
  activeTarget: InteractiveTarget | null;
  discoveredZones: ZoneId[];
  discoveredTargets: string[];
  mobileInput: MobileInputState;
  cameraYawDelta: number;
  showControlsHelp: boolean;
  showResumeSheet: boolean;

  setHasStarted: (started: boolean) => void;
  setIsLoaded: (loaded: boolean) => void;
  setTimeOfDay: (t: number) => void;
  advanceTime: (delta: number) => void;
  setAutoCycle: (auto: boolean) => void;
  toggleCyclePaused: () => void;
  setPresetTime: (phase: DayPhase) => void;
  toggleSound: () => void;
  setPlayerTransform: (pos: [number, number, number], rot: number) => void;
  teleportToZone: (zoneId: ZoneId) => void;
  clearTeleport: () => void;
  setCurrentZone: (zone: ZoneId | null) => void;
  setNearbyTarget: (target: InteractiveTarget | null) => void;
  openTarget: (target: InteractiveTarget) => void;
  closeActiveTarget: () => void;
  setMobileInput: (input: Partial<MobileInputState>) => void;
  addCameraYawDelta: (delta: number) => void;
  consumeCameraYawDelta: () => number;
  setShowControlsHelp: (show: boolean) => void;
  setShowResumeSheet: (show: boolean) => void;
}

export const useWorldStore = create<WorldState>((set, get) => ({
  hasStarted: false,
  isLoaded: false,
  timeOfDay: 0.34, // Start in vibrant late morning / afternoon
  autoCycle: true,
  isCyclePaused: false,
  soundEnabled: true,
  playerPosition: [0, 1.5, 6],
  playerRotation: Math.PI,
  teleportTarget: null,
  currentZone: 'home',
  nearbyTarget: null,
  activeTarget: null,
  discoveredZones: ['home'],
  discoveredTargets: [],
  mobileInput: { x: 0, y: 0, run: false, jump: false },
  cameraYawDelta: 0,
  showControlsHelp: false,
  showResumeSheet: false,

  setHasStarted: (hasStarted) => set({ hasStarted }),
  setIsLoaded: (isLoaded) => set({ isLoaded }),
  setTimeOfDay: (timeOfDay) => set({ timeOfDay: ((timeOfDay % 1) + 1) % 1 }),
  advanceTime: (delta) => {
    const { autoCycle, isCyclePaused, timeOfDay } = get();
    if (!autoCycle || isCyclePaused) return;
    // Full day-night cycle every ~95 seconds
    const next = (timeOfDay + delta * 0.0105) % 1;
    set({ timeOfDay: next });
  },
  setAutoCycle: (autoCycle) => set({ autoCycle, isCyclePaused: false }),
  toggleCyclePaused: () => set((s) => ({ isCyclePaused: !s.isCyclePaused })),
  setPresetTime: (phase) => {
    const presetMap: Record<DayPhase, number> = {
      morning: 0.12,
      afternoon: 0.38,
      sunset: 0.66,
      night: 0.88,
    };
    set({ timeOfDay: presetMap[phase], autoCycle: false, isCyclePaused: false });
  },
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  setPlayerTransform: (playerPosition, playerRotation) =>
    set({ playerPosition, playerRotation }),
  teleportToZone: (zoneId) => {
    const zone = WORLD_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    set((s) => ({
      teleportTarget: zone.spawnPoint,
      currentZone: zoneId,
      activeTarget: null,
      discoveredZones: s.discoveredZones.includes(zoneId)
        ? s.discoveredZones
        : [...s.discoveredZones, zoneId],
    }));
  },
  clearTeleport: () => set({ teleportTarget: null }),
  setCurrentZone: (zoneId) =>
    set((s) => {
      if (zoneId === s.currentZone) return s;
      const discovered =
        zoneId && !s.discoveredZones.includes(zoneId)
          ? [...s.discoveredZones, zoneId]
          : s.discoveredZones;
      return { currentZone: zoneId, discoveredZones: discovered };
    }),
  setNearbyTarget: (nearbyTarget) => set({ nearbyTarget }),
  openTarget: (target) =>
    set((s) => ({
      activeTarget: target,
      discoveredTargets: s.discoveredTargets.includes(target.id)
        ? s.discoveredTargets
        : [...s.discoveredTargets, target.id],
      discoveredZones: s.discoveredZones.includes(target.zoneId)
        ? s.discoveredZones
        : [...s.discoveredZones, target.zoneId],
    })),
  closeActiveTarget: () => set({ activeTarget: null }),
  setMobileInput: (input) =>
    set((s) => ({ mobileInput: { ...s.mobileInput, ...input } })),
  addCameraYawDelta: (delta) =>
    set((s) => ({ cameraYawDelta: s.cameraYawDelta + delta })),
  consumeCameraYawDelta: () => {
    const d = get().cameraYawDelta;
    if (d !== 0) set({ cameraYawDelta: 0 });
    return d;
  },
  setShowControlsHelp: (showControlsHelp) => set({ showControlsHelp }),
  setShowResumeSheet: (showResumeSheet) => set({ showResumeSheet }),
}));
