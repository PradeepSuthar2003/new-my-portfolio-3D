'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cloud, Clouds } from '@react-three/drei';
import * as THREE from 'three';
import { useWorldStore } from '@/store/worldStore';

interface TreeDef {
  pos: [number, number, number];
  scale: number;
  color: string;
}

function StylizedTree({ pos, scale, color }: TreeDef) {
  return (
    <group position={pos} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.34, 2.2, 7]} />
        <meshStandardMaterial color="#78350f" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.7, 0]} castShadow>
        <coneGeometry args={[1.45, 2.3, 8]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
      <mesh position={[0, 3.85, 0]} castShadow>
        <coneGeometry args={[1.05, 1.8, 8]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
    </group>
  );
}

function FlyingBirds() {
  const groupRef = useRef<THREE.Group>(null);
  const birds = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        radius: 18 + (i % 4) * 11,
        speed: 0.22 + (i % 3) * 0.08,
        offset: (i / 12) * Math.PI * 2,
        height: 11 + (i % 5) * 2.2,
      })),
    []
  );

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;
    const tod = useWorldStore.getState().timeOfDay;
    // Birds fly during Morning & Afternoon
    group.visible = tod < 0.62;
    if (!group.visible) return;

    const t = clock.getElapsedTime();
    group.children.forEach((child, idx) => {
      const b = birds[idx];
      if (!b) return;
      const a = t * b.speed + b.offset;
      child.position.set(
        Math.cos(a) * b.radius,
        b.height + Math.sin(t * 2 + idx) * 0.6,
        Math.sin(a) * b.radius
      );
      child.rotation.y = -a;
      // Wing flap
      const wingL = child.children[0];
      const wingR = child.children[1];
      if (wingL && wingR) {
        const flap = Math.sin(t * 9 + idx) * 0.45;
        wingL.rotation.z = flap;
        wingR.rotation.z = -flap;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {birds.map((_, i) => (
        <group key={i}>
          <mesh position={[-0.25, 0, 0]}>
            <boxGeometry args={[0.45, 0.05, 0.16]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[0.25, 0, 0]}>
            <boxGeometry args={[0.45, 0.05, 0.16]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Vegetation() {
  const cloudsRef = useRef<THREE.Group>(null);

  const trees = useMemo<TreeDef[]>(
    () => [
      // Home Island perimeter trees (placed cleanly between bridge corridors)
      { pos: [-11.5, 0, 0], scale: 1.0, color: '#22c55e' },
      { pos: [11.5, 0, 0], scale: 1.1, color: '#16a34a' },
      { pos: [-6.5, 0, -11.2], scale: 1.05, color: '#f472b6' },
      { pos: [6.5, 0, -11.2], scale: 0.95, color: '#f472b6' },
      { pos: [-6.5, 0, 11.2], scale: 0.95, color: '#4ade80' },
      { pos: [6.5, 0, 11.2], scale: 1.0, color: '#22c55e' },
      // Project Island accents
      { pos: [-47.5, 0, 24], scale: 1.0, color: '#0ea5e9' },
      { pos: [-24.5, 0, 28], scale: 0.9, color: '#22c55e' },
      // Education Mountain pines
      { pos: [21.5, 0, 29], scale: 1.15, color: '#15803d' },
      { pos: [45.5, 0, 18], scale: 1.05, color: '#166534' },
      { pos: [44, 0, 34], scale: 1.0, color: '#22c55e' },
      // Contact Island trees
      { pos: [-8.5, 0, 44], scale: 0.95, color: '#10b981' },
      { pos: [8.5, 0, 44], scale: 0.95, color: '#f472b6' },
    ],
    []
  );

  const flowers = useMemo(
    () => [
      { pos: [-4, 0.05, 3] as [number, number, number], color: '#f43f5e' },
      { pos: [4.5, 0.05, 2.5] as [number, number, number], color: '#fbbf24' },
      { pos: [-6, 0.05, -2] as [number, number, number], color: '#c084fc' },
      { pos: [6.5, 0.05, -2.5] as [number, number, number], color: '#fb7185' },
      { pos: [-2.5, 0.05, 9] as [number, number, number], color: '#38bdf8' },
      { pos: [3, 0.05, 9.5] as [number, number, number], color: '#fde047' },
      { pos: [-5, 0.05, 39] as [number, number, number], color: '#fb7185' },
      { pos: [5, 0.05, 39] as [number, number, number], color: '#fde047' },
    ],
    []
  );

  useFrame((_, rawDelta) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += Math.min(rawDelta, 0.05) * 0.012;
    }
  });

  return (
    <group>
      {trees.map((t, i) => (
        <StylizedTree key={i} {...t} />
      ))}

      {/* Stylized Flower Clusters */}
      {flowers.map((f, i) => (
        <group key={i} position={f.pos}>
          <mesh position={[0, 0.18, 0]}>
            <sphereGeometry args={[0.24, 10, 10]} />
            <meshStandardMaterial color={f.color} roughness={0.6} />
          </mesh>
          <mesh position={[0.4, 0.14, 0.3]}>
            <sphereGeometry args={[0.18, 10, 10]} />
            <meshStandardMaterial color={f.color} roughness={0.6} />
          </mesh>
          <mesh position={[-0.35, 0.15, 0.25]}>
            <sphereGeometry args={[0.2, 10, 10]} />
            <meshStandardMaterial color="#fde047" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Animated Stylized Clouds */}
      <group ref={cloudsRef} position={[0, 26, -10]}>
        <Clouds material={THREE.MeshBasicMaterial}>
          <Cloud
            segments={16}
            bounds={[12, 3, 5]}
            volume={8}
            color="#ffffff"
            position={[-35, 2, -25]}
            opacity={0.75}
          />
          <Cloud
            segments={16}
            bounds={[14, 3, 6]}
            volume={9}
            color="#ffffff"
            position={[38, 4, -20]}
            opacity={0.75}
          />
          <Cloud
            segments={14}
            bounds={[10, 3, 4]}
            volume={7}
            color="#ffffff"
            position={[0, 5, 35]}
            opacity={0.7}
          />
        </Clouds>
      </group>

      {/* Flying Birds */}
      <FlyingBirds />
    </group>
  );
}
