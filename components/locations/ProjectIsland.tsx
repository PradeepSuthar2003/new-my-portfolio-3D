'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';
import { resumeData } from '@/data/resume';

function ProjectPortal({
  position,
  color,
  rotationY = 0,
}: {
  position: [number, number, number];
  color: string;
  rotationY?: number;
}) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (coreRef.current) {
      coreRef.current.rotation.z = clock.getElapsedTime() * 1.1;
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Portal Arch */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <torusGeometry args={[1.6, 0.22, 12, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Glowing Energy Core */}
      <mesh ref={coreRef} position={[0, 2.2, 0]}>
        <torusGeometry args={[1.22, 0.08, 10, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.4}
        />
      </mesh>
      <mesh position={[0, 2.2, 0]}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function ProjectIsland() {
  const projTargets = INTERACTIVE_TARGETS.filter((t) => t.zoneId === 'projects');

  return (
    <group>
      <Billboard position={[-36, 7.6, 24]} follow>
        <Text
          fontSize={0.6}
          color="#7dd3fc"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          PROJECT ISLAND • MY BUILDS
        </Text>
      </Billboard>

      {projTargets.map((target) => {
        const proj = resumeData.projects.find((p) => p.id === target.itemId);
        const color = proj?.color || '#38bdf8';
        return (
          <group key={target.id}>
            <ProjectPortal
              position={[target.position[0], 0, target.position[2] - 2.2]}
              color={color}
              rotationY={target.position[0] < -36 ? 0.4 : -0.4}
            />
            <InteractiveBeacon target={target} color={color} labelY={4.5} />
          </group>
        );
      })}
    </group>
  );
}
