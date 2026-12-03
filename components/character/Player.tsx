'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';

interface PlayerProps {
  isMoving: boolean;
  isRunning: boolean;
  isGrounded: boolean;
  showNameTag?: boolean;
}

export function Player({
  isMoving,
  isRunning,
  isGrounded,
  showNameTag = true,
}: PlayerProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = isRunning ? 13 : 8;
    const amp = isMoving ? (isRunning ? 0.85 : 0.55) : 0;

    if (bodyRef.current) {
      if (!isGrounded) {
        bodyRef.current.position.y = THREE.MathUtils.lerp(
          bodyRef.current.position.y,
          0.12,
          0.2
        );
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(
          bodyRef.current.rotation.x,
          -0.08,
          0.15
        );
      } else if (isMoving) {
        bodyRef.current.position.y = Math.abs(Math.sin(t * speed)) * 0.12;
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(
          bodyRef.current.rotation.x,
          isRunning ? 0.18 : 0.08,
          0.15
        );
      } else {
        bodyRef.current.position.y = Math.sin(t * 2.4) * 0.04;
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(
          bodyRef.current.rotation.x,
          0,
          0.15
        );
      }
    }

    if (leftArmRef.current && rightArmRef.current) {
      if (!isGrounded) {
        leftArmRef.current.rotation.x = -0.9;
        rightArmRef.current.rotation.x = -0.9;
      } else if (isMoving) {
        leftArmRef.current.rotation.x = Math.sin(t * speed) * amp;
        rightArmRef.current.rotation.x = -Math.sin(t * speed) * amp;
      } else {
        leftArmRef.current.rotation.x = Math.sin(t * 2.4) * 0.05;
        rightArmRef.current.rotation.x = -Math.sin(t * 2.4) * 0.05;
      }
    }

    if (leftLegRef.current && rightLegRef.current) {
      if (!isGrounded) {
        leftLegRef.current.rotation.x = 0.45;
        rightLegRef.current.rotation.x = -0.35;
      } else if (isMoving) {
        leftLegRef.current.rotation.x = -Math.sin(t * speed) * amp * 1.1;
        rightLegRef.current.rotation.x = Math.sin(t * speed) * amp * 1.1;
      } else {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
          leftLegRef.current.rotation.x,
          0,
          0.2
        );
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
          rightLegRef.current.rotation.x,
          0,
          0.2
        );
      }
    }

    if (headRef.current) {
      headRef.current.rotation.y = isMoving ? 0 : Math.sin(t * 1.3) * 0.08;
    }

    if (shadowRef.current) {
      const s = isGrounded ? 1 : 0.72;
      shadowRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      {/* Subtle ground contact shadow */}
      <mesh
        ref={shadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.03, 0]}
      >
        <circleGeometry args={[0.55, 24]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.28} />
      </mesh>

      <group ref={bodyRef}>
        {/* Torso / Developer Hoodie */}
        <mesh position={[0, 1.02, 0]} castShadow>
          <capsuleGeometry args={[0.3, 0.42, 8, 16]} />
          <meshStandardMaterial color="#4f46e5" roughness={0.55} />
        </mesh>

        {/* Hoodie Accent Scarf / Collar */}
        <mesh position={[0, 1.32, 0.02]} castShadow>
          <torusGeometry args={[0.24, 0.07, 10, 20]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.4} />
        </mesh>

        {/* Explorer Backpack */}
        <mesh position={[0, 1.05, -0.28]} castShadow>
          <boxGeometry args={[0.42, 0.5, 0.22]} />
          <meshStandardMaterial color="#0ea5e9" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.12, -0.4]} castShadow>
          <boxGeometry args={[0.28, 0.22, 0.06]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 1.66, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.3, 24, 24]} />
            <meshStandardMaterial color="#f6c7a1" roughness={0.6} />
          </mesh>

          {/* Stylized Hair */}
          <mesh position={[0, 0.1, -0.03]} castShadow>
            <sphereGeometry args={[0.315, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.22, 0.14]} rotation={[0.4, 0, 0]} castShadow>
            <boxGeometry args={[0.36, 0.12, 0.2]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.1, 0.02, 0.27]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.1, 0.02, 0.27]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {/* Eye catchlights */}
          <mesh position={[-0.09, 0.035, 0.3]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.11, 0.035, 0.3]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Left Arm */}
        <mesh ref={leftArmRef} position={[-0.4, 1.04, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.38, 6, 12]} />
          <meshStandardMaterial color="#6366f1" roughness={0.55} />
        </mesh>

        {/* Right Arm */}
        <mesh ref={rightArmRef} position={[0.4, 1.04, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.38, 6, 12]} />
          <meshStandardMaterial color="#6366f1" roughness={0.55} />
        </mesh>

        {/* Left Leg */}
        <mesh ref={leftLegRef} position={[-0.15, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>

        {/* Right Leg */}
        <mesh ref={rightLegRef} position={[0.15, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>
      </group>

      {showNameTag && (
        <Billboard position={[0, 2.38, 0]} follow>
          <mesh position={[0, 0, -0.02]}>
            <planeGeometry args={[1.9, 0.36]} />
            <meshBasicMaterial color="#0f172a" transparent opacity={0.65} />
          </mesh>
          <Text
            fontSize={0.17}
            color="#f8fafc"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.015}
            outlineColor="#0f172a"
          >
            Pradeep Suthar
          </Text>
        </Billboard>
      )}
    </group>
  );
}
