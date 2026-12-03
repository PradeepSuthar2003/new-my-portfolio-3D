'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';

export function HomeIsland() {
  const obeliskRingRef = useRef<THREE.Mesh>(null);
  const aboutTarget = INTERACTIVE_TARGETS.find((t) => t.id === 'interact-about')!;

  useFrame(({ clock }) => {
    if (obeliskRingRef.current) {
      obeliskRingRef.current.rotation.z = clock.getElapsedTime() * 0.6;
      obeliskRingRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.25;
    }
  });

  return (
    <group>
      {/* Zone Title Banner */}
      <Billboard position={[0, 7.2, -5.5]} follow>
        <Text
          fontSize={0.55}
          color="#fef08a"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          HOME ISLAND • ABOUT ME
        </Text>
      </Billboard>

      {/* Central Wayfinder Pavilion */}
      <group position={[0, 0, -5.5]}>
        <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[3.4, 3.8, 0.5, 8]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
        </mesh>
        {/* 4 Pavilion Pillars */}
        {[
          [-2.1, -2.1],
          [2.1, -2.1],
          [-2.1, 2.1],
          [2.1, 2.1],
        ].map(([px, pz], i) => (
          <mesh key={i} position={[px, 2.1, pz]} castShadow>
            <cylinderGeometry args={[0.2, 0.24, 3.6, 10]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
          </mesh>
        ))}
        {/* Pavilion Dome Roof */}
        <mesh position={[0, 4.2, 0]} castShadow>
          <coneGeometry args={[3.5, 2.1, 8]} />
          <meshStandardMaterial color="#4f46e5" roughness={0.45} />
        </mesh>
        {/* Spinning Halo */}
        <mesh ref={obeliskRingRef} position={[0, 5.5, 0]}>
          <torusGeometry args={[1.1, 0.08, 12, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>

      {/* Cozy Stylized Cottage on the side */}
      <group position={[6.8, 0, -1.5]} rotation={[0, -0.6, 0]}>
        <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 2.2, 2.4]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.8} />
        </mesh>
        <mesh position={[0, 2.8, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[2.3, 1.6, 4]} />
          <meshStandardMaterial color="#e11d48" roughness={0.65} />
        </mesh>
        {/* Glowing Cottage Window */}
        <mesh position={[0, 1.15, 1.22]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#f59e0b"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      {/* Interactive About Me Beacon */}
      <InteractiveBeacon target={aboutTarget} color="#34d399" labelY={3.1} />
    </group>
  );
}
