'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';

export function EducationMountain() {
  const waterfallRef = useRef<THREE.Mesh>(null);
  const eduTargets = INTERACTIVE_TARGETS.filter((t) => t.zoneId === 'education');

  useFrame(({ clock }) => {
    if (waterfallRef.current) {
      const mat = waterfallRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.4 + Math.sin(clock.getElapsedTime() * 4) * 0.15;
    }
  });

  return (
    <group>
      <Billboard position={[36, 11.2, 27]} follow>
        <Text
          fontSize={0.6}
          color="#fcd34d"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          EDUCATION MOUNTAIN • ACADEMICS
        </Text>
      </Billboard>

      {/* Stylized Terraced Mountain Peak */}
      <group position={[38, 0, 29]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[9.5, 11.5, 3, 12]} />
          <meshStandardMaterial color="#65a30d" roughness={0.85} />
        </mesh>
        <mesh position={[1, 4.2, 1]} castShadow receiveShadow>
          <coneGeometry args={[7.2, 5.5, 10]} />
          <meshStandardMaterial color="#64748b" roughness={0.9} />
        </mesh>
        {/* Snow / Cloud Cap */}
        <mesh position={[1, 6.2, 1]} castShadow>
          <coneGeometry args={[2.5, 2.0, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>

        {/* Cascading Waterfall down the eastern mountain slope */}
        <mesh
          ref={waterfallRef}
          position={[5.5, 1.8, -4.5]}
          rotation={[0.45, 0.75, 0]}
        >
          <boxGeometry args={[1.8, 6.5, 0.3]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.45}
            transparent
            opacity={0.85}
          />
        </mesh>
      </group>

      {/* BCA & MCA Shrines */}
      {eduTargets.map((target, idx) => (
        <InteractiveBeacon
          key={target.id}
          target={target}
          color={idx === 0 ? '#f59e0b' : '#fbbf24'}
          labelY={3.6}
        />
      ))}
    </group>
  );
}
