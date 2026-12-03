'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorldStore } from '@/store/worldStore';
import { WORLD_ZONES } from '@/data/worldLocations';

const WATER_DAY = new THREE.Color('#22b8cf');
const WATER_SUNSET = new THREE.Color('#c06c84');
const WATER_NIGHT = new THREE.Color('#0f2547');

export function Water() {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const tempColor = useRef(new THREE.Color());

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = -1.2 + Math.sin(t * 0.9) * 0.08;
    }

    if (matRef.current) {
      const tod = useWorldStore.getState().timeOfDay;
      if (tod < 0.52) {
        tempColor.current.copy(WATER_DAY);
      } else if (tod < 0.74) {
        const k = (tod - 0.52) / 0.22;
        tempColor.current.lerpColors(WATER_DAY, WATER_SUNSET, k);
      } else if (tod < 0.9) {
        const k = (tod - 0.74) / 0.16;
        tempColor.current.lerpColors(WATER_SUNSET, WATER_NIGHT, k);
      } else {
        const k = (tod - 0.9) / 0.1;
        tempColor.current.lerpColors(WATER_NIGHT, WATER_DAY, k);
      }
      matRef.current.color.copy(tempColor.current);
    }
  });

  return (
    <group>
      {/* Main Ocean Surface */}
      <mesh
        ref={waterRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.2, 0]}
        receiveShadow
      >
        <circleGeometry args={[180, 64]} />
        <meshStandardMaterial
          ref={matRef}
          color="#22b8cf"
          roughness={0.18}
          metalness={0.25}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Subtle shoreline foam rings around each island */}
      {WORLD_ZONES.map((zone) => (
        <mesh
          key={zone.id}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[zone.position[0], -1.08, zone.position[2]]}
        >
          <ringGeometry args={[zone.radius + 0.1, zone.radius + 1.1, 48]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}
