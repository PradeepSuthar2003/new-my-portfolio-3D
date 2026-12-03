'use client';

import { Billboard, Text } from '@react-three/drei';
import { INTERACTIVE_TARGETS } from '@/data/worldLocations';
import { InteractiveBeacon } from '@/components/world/InteractiveBeacon';
import { resumeData } from '@/data/resume';

function MagicTree({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.36, 2.6, 8]} />
        <meshStandardMaterial color="#4a2c2a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <dodecahedronGeometry args={[1.35, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.6, 2.4, 0.5]} castShadow>
        <dodecahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

export function SkillsForest() {
  const skillTargets = INTERACTIVE_TARGETS.filter((t) => t.zoneId === 'skills');

  return (
    <group>
      <Billboard position={[36, 7.8, -22]} follow>
        <Text
          fontSize={0.6}
          color="#6ee7b7"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#0f172a"
        >
          SKILLS FOREST • TECH ARSENAL
        </Text>
      </Billboard>

      {/* Enchanted trees around each skill grove */}
      <MagicTree position={[36, 0, -32]} color="#10b981" scale={1.15} />
      <MagicTree position={[46, 0, -24]} color="#f59e0b" scale={1.05} />
      <MagicTree position={[27, 0, -25]} color="#38bdf8" scale={1.0} />
      <MagicTree position={[44, 0, -13]} color="#c084fc" scale={1.1} />
      <MagicTree position={[29, 0, -12]} color="#fb7185" scale={0.95} />
      <MagicTree position={[37, 0, -21]} color="#34d399" scale={1.25} />

      {skillTargets.map((target) => {
        const cat = resumeData.skills.find((s) => s.id === target.itemId);
        return (
          <InteractiveBeacon
            key={target.id}
            target={target}
            color={cat?.color || '#10b981'}
          />
        );
      })}
    </group>
  );
}
