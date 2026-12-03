'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { BRIDGES, WORLD_ZONES, ZoneId } from '@/data/worldLocations';

const ISLAND_COLORS: Record<ZoneId, { top: string; rim: string }> = {
  home: { top: '#4ade80', rim: '#fde68a' },
  experience: { top: '#34d399', rim: '#94a3b8' },
  skills: { top: '#22c55e', rim: '#86efac' },
  projects: { top: '#38bdf8', rim: '#cbd5e1' },
  education: { top: '#84cc16', rim: '#d97706' },
  achievements: { top: '#a78bfa', rim: '#e2e8f0' },
  contact: { top: '#34d399', rim: '#fda4af' },
};

function BridgeMesh({
  start,
  end,
  width,
  startY,
  endY,
}: {
  start: [number, number];
  end: [number, number];
  width: number;
  startY: number;
  endY: number;
}) {
  const { planks, length, angle, midX, midZ } = useMemo(() => {
    const dx = end[0] - start[0];
    const dz = end[1] - start[1];
    const len = Math.hypot(dx, dz);
    const ang = Math.atan2(dx, dz);
    const count = Math.max(8, Math.floor(len / 1.35));
    const arr = [];
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = start[0] + dx * t;
      const z = start[1] + dz * t;
      const y = startY + (endY - startY) * t + Math.sin(t * Math.PI) * 0.75;
      arr.push({ x, y, z, t, isPost: i % 4 === 0 });
    }
    return {
      planks: arr,
      length: len,
      angle: ang,
      midX: (start[0] + end[0]) / 2,
      midZ: (start[1] + end[1]) / 2,
    };
  }, [start, end, startY, endY]);

  return (
    <group>
      {planks.map((p, idx) => (
        <group key={idx} position={[p.x, p.y, p.z]} rotation={[0, angle, 0]}>
          <mesh receiveShadow castShadow position={[0, -0.12, 0]}>
            <boxGeometry args={[width, 0.24, 1.1]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#92400e' : '#78350f'}
              roughness={0.8}
            />
          </mesh>
          {p.isPost && (
            <>
              <mesh position={[-width / 2 + 0.15, 0.55, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.12, 1.2, 8]} />
                <meshStandardMaterial color="#78350f" roughness={0.85} />
              </mesh>
              <mesh position={[width / 2 - 0.15, 0.55, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.12, 1.2, 8]} />
                <meshStandardMaterial color="#78350f" roughness={0.85} />
              </mesh>
              {/* Warm bridge lantern */}
              <mesh position={[-width / 2 + 0.15, 1.22, 0]}>
                <sphereGeometry args={[0.14, 10, 10]} />
                <meshStandardMaterial
                  color="#fde047"
                  emissive="#f59e0b"
                  emissiveIntensity={1.2}
                />
              </mesh>
              <mesh position={[width / 2 - 0.15, 1.22, 0]}>
                <sphereGeometry args={[0.14, 10, 10]} />
                <meshStandardMaterial
                  color="#fde047"
                  emissive="#f59e0b"
                  emissiveIntensity={1.2}
                />
              </mesh>
            </>
          )}
        </group>
      ))}
      {/* Bridges use arched planks and posts without un-tilted under-beams */}
    </group>
  );
}

function FloatingSkyIsland({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[4.5, 4.2, 1.2, 8]} />
        <meshStandardMaterial color="#4ade80" roughness={0.8} />
      </mesh>
      <mesh position={[0, -2.1, 0]}>
        <coneGeometry args={[4.1, 3.4, 8]} />
        <meshStandardMaterial color="#64748b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow>
        <coneGeometry args={[1.1, 2.4, 7]} />
        <meshStandardMaterial color="#16a34a" roughness={0.75} />
      </mesh>
      <mesh position={[1.4, 1.1, 0.8]} castShadow>
        <coneGeometry args={[0.8, 1.8, 7]} />
        <meshStandardMaterial color="#22c55e" roughness={0.75} />
      </mesh>
    </group>
  );
}

export function Terrain() {
  const distantIslands = useMemo(
    () => [
      { pos: [-68, 12, -52] as [number, number, number], scale: 1.4 },
      { pos: [66, 15, -48] as [number, number, number], scale: 1.2 },
      { pos: [-70, 10, 46] as [number, number, number], scale: 1.1 },
      { pos: [68, 13, 48] as [number, number, number], scale: 1.5 },
      { pos: [0, 18, -82] as [number, number, number], scale: 1.6 },
    ],
    []
  );

  return (
    <group>
      {/* Main 7 World Islands */}
      {WORLD_ZONES.map((zone) => {
        const palette = ISLAND_COLORS[zone.id];
        return (
          <group
            key={zone.id}
            position={[zone.position[0], zone.position[1], zone.position[2]]}
          >
            {/* Lush grass top */}
            <mesh receiveShadow position={[0, -0.35, 0]}>
              <cylinderGeometry args={[zone.radius, zone.radius + 0.4, 0.7, 32]} />
              <meshStandardMaterial color={palette.top} roughness={0.82} />
            </mesh>

            {/* Sandy / stone rim */}
            <mesh receiveShadow position={[0, -0.95, 0]}>
              <cylinderGeometry
                args={[zone.radius + 0.45, zone.radius + 1.1, 0.7, 32]}
              />
              <meshStandardMaterial color={palette.rim} roughness={0.85} />
            </mesh>

            {/* Cliff underside */}
            <mesh position={[0, -3.2, 0]}>
              <cylinderGeometry
                args={[zone.radius + 0.8, zone.radius * 0.6, 4.0, 16]}
              />
              <meshStandardMaterial color="#475569" roughness={0.92} />
            </mesh>
          </group>
        );
      })}

      {/* Connecting Bridges */}
      {BRIDGES.map((b, i) => (
        <BridgeMesh
          key={i}
          start={b.start}
          end={b.end}
          width={b.width}
          startY={b.startY}
          endY={b.endY}
        />
      ))}

      {/* Distant Ghibli-style Floating Sky Islands */}
      {distantIslands.map((isl, idx) => (
        <FloatingSkyIsland key={idx} position={isl.pos} scale={isl.scale} />
      ))}
    </group>
  );
}
