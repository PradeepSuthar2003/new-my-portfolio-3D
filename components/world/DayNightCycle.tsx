'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useWorldStore } from '@/store/worldStore';

const SKY_COLORS = {
  morning: new THREE.Color('#f7b28b'),
  afternoon: new THREE.Color('#6ec6ff'),
  sunset: new THREE.Color('#d96b78'),
  night: new THREE.Color('#0c122e'),
};

const FOG_COLORS = {
  morning: new THREE.Color('#ffd3b6'),
  afternoon: new THREE.Color('#a8dcff'),
  sunset: new THREE.Color('#f08a7e'),
  night: new THREE.Color('#131b42'),
};

const SUN_COLORS = {
  morning: new THREE.Color('#ffbe76'),
  afternoon: new THREE.Color('#fff9e6'),
  sunset: new THREE.Color('#ff7954'),
  night: new THREE.Color('#82aaff'),
};

export function DayNightCycle() {
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const sunMeshRef = useRef<THREE.Mesh>(null);
  const moonMeshRef = useRef<THREE.Mesh>(null);
  const starsGroupRef = useRef<THREE.Group>(null);
  const firefliesRef = useRef<THREE.Group>(null);

  const skyColor = useMemo(() => new THREE.Color(), []);
  const fogColor = useMemo(() => new THREE.Color(), []);
  const sunColor = useMemo(() => new THREE.Color(), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const state = useWorldStore.getState();
    state.advanceTime(delta);

    const t = state.timeOfDay; // 0..1

    // Determine sky, fog, sun colors smoothly across 4 phases
    if (t < 0.25) {
      const k = t / 0.25;
      skyColor.lerpColors(SKY_COLORS.morning, SKY_COLORS.afternoon, k);
      fogColor.lerpColors(FOG_COLORS.morning, FOG_COLORS.afternoon, k);
      sunColor.lerpColors(SUN_COLORS.morning, SUN_COLORS.afternoon, k);
    } else if (t < 0.56) {
      const k = (t - 0.25) / 0.31;
      skyColor.lerpColors(SKY_COLORS.afternoon, SKY_COLORS.sunset, Math.pow(k, 2));
      fogColor.lerpColors(FOG_COLORS.afternoon, FOG_COLORS.sunset, Math.pow(k, 2));
      sunColor.lerpColors(SUN_COLORS.afternoon, SUN_COLORS.sunset, Math.pow(k, 2));
    } else if (t < 0.76) {
      const k = (t - 0.56) / 0.2;
      skyColor.lerpColors(SKY_COLORS.sunset, SKY_COLORS.night, k);
      fogColor.lerpColors(FOG_COLORS.sunset, FOG_COLORS.night, k);
      sunColor.lerpColors(SUN_COLORS.sunset, SUN_COLORS.night, k);
    } else {
      const k = (t - 0.76) / 0.24;
      skyColor.lerpColors(SKY_COLORS.night, SKY_COLORS.morning, Math.pow(k, 2.2));
      fogColor.lerpColors(FOG_COLORS.night, FOG_COLORS.morning, Math.pow(k, 2.2));
      sunColor.lerpColors(SUN_COLORS.night, SUN_COLORS.morning, Math.pow(k, 2.2));
    }

    scene.background = skyColor;
    if (scene.fog && scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(fogColor);
    }

    // Sun & Moon arc (t=0.38 is high noon, t=0.88 is midnight)
    const angle = (t - 0.13) * Math.PI * 2;
    const orbitRadius = 95;
    const sunX = Math.cos(angle) * orbitRadius;
    const sunY = Math.sin(angle) * orbitRadius;
    const sunZ = -32;

    if (sunMeshRef.current) {
      sunMeshRef.current.position.set(sunX, sunY, sunZ);
      sunMeshRef.current.visible = sunY > -15;
    }

    if (moonMeshRef.current) {
      moonMeshRef.current.position.set(-sunX, -sunY, sunZ);
      moonMeshRef.current.visible = -sunY > -15;
    }

    const isNight = t >= 0.74 || t < 0.04;
    const dayStrength = THREE.MathUtils.clamp(Math.sin(angle) * 1.2 + 0.2, 0, 1);

    if (dirLightRef.current) {
      if (sunY >= 0) {
        dirLightRef.current.position.set(sunX * 0.6, Math.max(sunY * 0.6, 12), 28);
        dirLightRef.current.intensity = 0.55 + dayStrength * 1.35;
      } else {
        // Moonlight
        dirLightRef.current.position.set(-sunX * 0.5, Math.max(-sunY * 0.6, 18), 24);
        dirLightRef.current.intensity = 0.45;
      }
      dirLightRef.current.color.copy(sunColor);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = isNight ? 0.45 : 0.75;
      hemiLightRef.current.color.copy(fogColor);
    }

    if (starsGroupRef.current) {
      starsGroupRef.current.visible = t > 0.65 || t < 0.14;
      starsGroupRef.current.rotation.y += delta * 0.008;
    }

    if (firefliesRef.current) {
      firefliesRef.current.visible = t > 0.62 || t < 0.18;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#a8dcff', 0.0062]} />

      <hemisphereLight
        ref={hemiLightRef}
        args={['#a8dcff', '#2d5a3c', 0.75]}
      />

      <directionalLight
        ref={dirLightRef}
        position={[35, 48, 28]}
        intensity={1.7}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={5}
        shadow-camera-far={160}
        shadow-camera-left={-75}
        shadow-camera-right={75}
        shadow-camera-top={75}
        shadow-camera-bottom={-75}
        shadow-bias={-0.0005}
      />

      {/* Stylized Sun */}
      <mesh ref={sunMeshRef} position={[40, 60, -32]}>
        <sphereGeometry args={[5.5, 24, 24]} />
        <meshBasicMaterial color="#fff3b0" />
      </mesh>

      {/* Stylized Moon */}
      <mesh ref={moonMeshRef} position={[-40, -60, -32]}>
        <sphereGeometry args={[4.2, 24, 24]} />
        <meshBasicMaterial color="#dbeafe" />
      </mesh>

      {/* Night Stars */}
      <group ref={starsGroupRef}>
        <Stars
          radius={110}
          depth={45}
          count={2600}
          factor={4.5}
          saturation={0.4}
          fade
          speed={0.6}
        />
      </group>

      {/* Magical Night Fireflies */}
      <group ref={firefliesRef}>
        <Sparkles
          count={140}
          scale={[110, 14, 110]}
          position={[0, 5, -5]}
          size={4}
          speed={0.45}
          opacity={0.85}
          color="#fde047"
        />
      </group>
    </>
  );
}
