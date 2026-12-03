'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveTarget } from '@/data/worldLocations';
import { useWorldStore } from '@/store/worldStore';
import { playInteractSound } from '@/utils/sound';

interface InteractiveBeaconProps {
  target: InteractiveTarget;
  color?: string;
  labelY?: number;
  crystalY?: number;
}

export function InteractiveBeacon({
  target,
  color = '#38bdf8',
  labelY = 3.2,
  crystalY = 1.6,
}: InteractiveBeaconProps) {
  const crystalRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const nearbyTarget = useWorldStore((s) => s.nearbyTarget);
  const discoveredTargets = useWorldStore((s) => s.discoveredTargets);
  const openTarget = useWorldStore((s) => s.openTarget);

  const isNearby = nearbyTarget?.id === target.id;
  const isDiscovered = discoveredTargets.includes(target.id);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 1.4;
      crystalRef.current.position.y = crystalY + Math.sin(t * 2.5) * 0.22;
    }
    if (ringRef.current) {
      const pulse = isNearby ? 1.15 + Math.sin(t * 5) * 0.1 : 1 + Math.sin(t * 2) * 0.04;
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    playInteractSound();
    openTarget(target);
  };

  return (
    <group
      position={[target.position[0], target.position[1] - 1.2, target.position[2]]}
      onClick={handleClick}
    >
      {/* Ground glowing proximity ring */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.06, 0]}
      >
        <ringGeometry args={[1.1, 1.4, 32]} />
        <meshBasicMaterial
          color={isNearby ? '#fde047' : color}
          transparent
          opacity={isNearby ? 0.9 : 0.45}
        />
      </mesh>

      {/* Stone pedestal */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.65, 0.85, 0.7, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* Floating interactive crystal */}
      <mesh ref={crystalRef} position={[0, crystalY, 0]} castShadow>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={isNearby ? '#fde047' : color}
          emissive={isNearby ? '#f59e0b' : color}
          emissiveIntensity={isNearby ? 1.4 : 0.75}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Floating label */}
      <Billboard position={[0, labelY, 0]} follow>
        <Text
          fontSize={0.32}
          color={isDiscovered ? '#86efac' : '#f8fafc'}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#0f172a"
        >
          {isDiscovered ? `✓ ${target.title}` : target.title}
        </Text>
      </Billboard>
    </group>
  );
}
