'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';

export function ContactIsland() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const contactTarget = INTERACTIVE_TARGETS.find(
    (t) => t.id === 'interact-contact'
  )!;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = t * 0.8;
      ring1Ref.current.rotation.x = Math.sin(t * 0.7) * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.6;
      ring2Ref.current.rotation.z = Math.cos(t * 0.5) * 0.4;
    }
  });

  return (
    <group>
      <Billboard position={[0, 8.2, 44]} follow>
        <Text
          fontSize={0.6}
          color="#fda4af"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          CONTACT ISLAND • LET&apos;S CONNECT
        </Text>
      </Billboard>

      {/* Central Glowing Beacon Structure */}
      <group position={[0, 0, 44.5]}>
        <mesh position={[0, 2.2, 0]} castShadow>
          <cylinderGeometry args={[0.6, 1.3, 4.4, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh ref={ring1Ref} position={[0, 4.8, 0]}>
          <torusGeometry args={[1.6, 0.09, 12, 32]} />
          <meshStandardMaterial
            color="#fb7185"
            emissive="#f43f5e"
            emissiveIntensity={1.2}
          />
        </mesh>
        <mesh ref={ring2Ref} position={[0, 4.8, 0]}>
          <torusGeometry args={[1.15, 0.07, 12, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      <InteractiveBeacon target={contactTarget} color="#fb7185" labelY={3.4} />
    </group>
  );
}
