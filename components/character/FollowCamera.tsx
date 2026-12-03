'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorldStore } from '@/store/worldStore';

interface FollowCameraProps {
  playerRef: React.RefObject<THREE.Group | null>;
  cameraYawRef: React.MutableRefObject<number>;
}

export function FollowCamera({ playerRef, cameraYawRef }: FollowCameraProps) {
  const { camera, gl } = useThree();
  const pitchRef = useRef(0.36);
  const distanceRef = useRef(11.5);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const targetPosVec = useRef(new THREE.Vector3());
  const desiredCamPos = useRef(new THREE.Vector3());
  const lookAtVec = useRef(new THREE.Vector3());

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      // Only orbit if dragging on the canvas itself
      if (e.target !== dom) return;
      isDraggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      cameraYawRef.current -= dx * 0.006;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current + dy * 0.005,
        0.12,
        1.05
      );
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      distanceRef.current = THREE.MathUtils.clamp(
        distanceRef.current + e.deltaY * 0.01,
        6.5,
        24
      );
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
    };
  }, [gl, cameraYawRef]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const state = useWorldStore.getState();

    // Consume touch camera yaw delta if any
    const yawDelta = state.consumeCameraYawDelta();
    if (yawDelta !== 0) {
      cameraYawRef.current += yawDelta;
    }

    if (!state.hasStarted) {
      // Cinematic welcome orbit around Home Island
      const t = clock.getElapsedTime() * 0.16;
      const radius = 19;
      desiredCamPos.current.set(
        Math.sin(t) * radius,
        9.5,
        Math.cos(t) * radius
      );
      camera.position.lerp(desiredCamPos.current, Math.min(1, delta * 3));
      camera.lookAt(0, 2, -2);
      return;
    }

    const player = playerRef.current;
    if (!player) return;

    targetPosVec.current.copy(player.position);
    const yaw = cameraYawRef.current;
    const pitch = pitchRef.current;
    const dist = distanceRef.current;

    const horiz = dist * Math.cos(pitch);
    const vert = dist * Math.sin(pitch);

    desiredCamPos.current.set(
      targetPosVec.current.x + Math.sin(yaw) * horiz,
      targetPosVec.current.y + 1.8 + vert,
      targetPosVec.current.z + Math.cos(yaw) * horiz
    );

    camera.position.lerp(desiredCamPos.current, Math.min(1, delta * 7.5));

    lookAtVec.current.set(
      targetPosVec.current.x,
      targetPosVec.current.y + 1.6,
      targetPosVec.current.z
    );
    camera.lookAt(lookAtVec.current);
  });

  return null;
}
