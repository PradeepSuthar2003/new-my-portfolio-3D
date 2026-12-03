'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';
import { useWorldStore } from '@/store/worldStore';

interface TowerProps {
  position: [number, number, number];
  height: number;
  width: number;
  bodyColor: string;
  glowColor: string;
  label: string;
}

function CityTower({
  position,
  height,
  width,
  bodyColor,
  glowColor,
  label,
}: TowerProps) {
  const windowMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    if (windowMatRef.current) {
      const tod = useWorldStore.getState().timeOfDay;
      const isNight = tod > 0.65 || tod < 0.14;
      windowMatRef.current.emissiveIntensity = isNight ? 1.8 : 0.45;
    }
  });

  const rows = Math.floor(height / 1.4);

  return (
    <group position={position}>
      {/* Main Building */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, width]} />
        <meshStandardMaterial color={bodyColor} roughness={0.45} metalness={0.2} />
      </mesh>

      {/* Crown / Spire */}
      <mesh position={[0, height + 0.7, 0]} castShadow>
        <coneGeometry args={[width * 0.45, 1.4, 4]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Illuminated Windows */}
      {Array.from({ length: rows }).map((_, r) => (
        <mesh
          key={r}
          position={[0, 1.1 + r * 1.3, width / 2 + 0.02]}
        >
          <planeGeometry args={[width * 0.65, 0.55]} />
          <meshStandardMaterial
            ref={r === 0 ? windowMatRef : undefined}
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}

      <Billboard position={[0, height + 2.1, 0]} follow>
        <Text
          fontSize={0.34}
          color="#f8fafc"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#0f172a"
        >
          {label}
        </Text>
      </Billboard>
    </group>
  );
}

export function ExperienceCity() {
  const expTargets = INTERACTIVE_TARGETS.filter((t) => t.zoneId === 'experience');

  return (
    <group>
      <Billboard position={[-36, 12.5, -24]} follow>
        <Text
          fontSize={0.6}
          color="#a5b4fc"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          EXPERIENCE CITY • BANKAI INFORMATICS
        </Text>
      </Billboard>

      {/* Software Developer Tower */}
      <CityTower
        position={[-36, 0, -34.5]}
        height={9.5}
        width={3.6}
        bodyColor="#1e293b"
        glowColor="#10b981"
        label="Software Developer"
      />

      {/* Associate Software Developer Tower */}
      <CityTower
        position={[-46.5, 0, -21]}
        height={7.5}
        width={3.2}
        bodyColor="#1e1b4b"
        glowColor="#6366f1"
        label="Associate Developer"
      />

      {/* Trainee Software Developer Building */}
      <CityTower
        position={[-25.5, 0, -21]}
        height={5.6}
        width={3.0}
        bodyColor="#334155"
        glowColor="#f59e0b"
        label="Trainee Developer"
      />

      {/* Interactive Beacons */}
      {expTargets.map((target, idx) => (
        <InteractiveBeacon
          key={target.id}
          target={target}
          color={['#10b981', '#6366f1', '#f59e0b'][idx] || '#6366f1'}
        />
      ))}
    </group>
  );
}
