'use client';

import { Billboard, Text } from '@react-three/drei';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';

export function AchievementCastle() {
  const achTarget = INTERACTIVE_TARGETS.find(
    (t) => t.id === 'interact-achievements'
  )!;

  return (
    <group>
      <Billboard position={[0, 12.8, -54]} follow>
        <Text
          fontSize={0.62}
          color="#e9d5ff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          ACHIEVEMENT CASTLE • MILESTONES & AI
        </Text>
      </Billboard>

      {/* Stylized Castle Structure */}
      <group position={[0, 2, -55]}>
        {/* Central Keep */}
        <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.5, 6.4, 5.5]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
        </mesh>
        {/* Keep Roof */}
        <mesh position={[0, 7.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[5.5, 3.2, 4]} />
          <meshStandardMaterial color="#7c3aed" roughness={0.5} />
        </mesh>

        {/* 4 Corner Turrets */}
        {[
          [-4.2, -3.2],
          [4.2, -3.2],
          [-4.2, 3.2],
          [4.2, 3.2],
        ].map(([tx, tz], i) => (
          <group key={i} position={[tx, 0, tz]}>
            <mesh position={[0, 3.8, 0]} castShadow>
              <cylinderGeometry args={[1.1, 1.25, 7.6, 12]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
            </mesh>
            <mesh position={[0, 8.6, 0]} castShadow>
              <coneGeometry args={[1.45, 2.4, 12]} />
              <meshStandardMaterial color="#9333ea" roughness={0.45} />
            </mesh>
            {/* Golden Finial */}
            <mesh position={[0, 10.0, 0]}>
              <sphereGeometry args={[0.25, 10, 10]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={0.8}
              />
            </mesh>
          </group>
        ))}

        {/* Glowing Castle Gate */}
        <mesh position={[0, 1.5, 2.8]}>
          <boxGeometry args={[2.2, 3.0, 0.2]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#9333ea"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      <InteractiveBeacon target={achTarget} color="#c084fc" labelY={3.8} />
    </group>
  );
}
