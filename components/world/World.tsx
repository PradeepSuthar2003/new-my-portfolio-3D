'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { DayNightCycle } from './DayNightCycle';
import { Terrain } from './Terrain';
import { Water } from './Water';
import { Vegetation } from './Vegetation';
import { CharacterController } from '@/components/character/CharacterController';
import { FollowCamera } from '@/components/character/FollowCamera';
import { HomeIsland } from '@/components/locations/HomeIsland';
import { ExperienceCity } from '@/components/locations/ExperienceCity';
import { SkillsForest } from '@/components/locations/SkillsForest';
import { ProjectIsland } from '@/components/locations/ProjectIsland';
import { EducationMountain } from '@/components/locations/EducationMountain';
import { AchievementCastle } from '@/components/locations/AchievementCastle';
import { ContactIsland } from '@/components/locations/ContactIsland';
import { useWorldStore } from '@/store/worldStore';

function SceneContent() {
  const playerRef = useRef<THREE.Group | null>(null);
  const cameraYawRef = useRef(0);
  const setIsLoaded = useWorldStore((s) => s.setIsLoaded);

  useEffect(() => {
    setIsLoaded(true);
  }, [setIsLoaded]);

  return (
    <>
      <DayNightCycle />
      <Terrain />
      <Water />
      <Vegetation />

      <HomeIsland />
      <ExperienceCity />
      <SkillsForest />
      <ProjectIsland />
      <EducationMountain />
      <AchievementCastle />
      <ContactIsland />

      <CharacterController playerRef={playerRef} cameraYawRef={cameraYawRef} />
      <FollowCamera playerRef={playerRef} cameraYawRef={cameraYawRef} />
    </>
  );
}

export function World() {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-950 text-slate-100 p-6 text-center">
        <div className="max-w-md space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold">3D Graphics Unavailable</h2>
          <p className="text-sm text-slate-300">
            Your browser or device does not currently support WebGL. You can still
            view Pradeep Suthar&apos;s full resume using the Resume button in the
            navigation bar.
          </p>
          <button
            onClick={() => useWorldStore.getState().setShowResumeSheet(true)}
            className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
          >
            Open Full Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 9.5, 19], fov: 50, near: 0.2, far: 260 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
