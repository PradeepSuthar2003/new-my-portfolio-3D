'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Player } from './Player';
import {
  getWorldGroundAt,
  INTERACTIVE_TARGETS,
  InteractiveTarget,
} from '@/data/worldLocations';
import { useWorldStore } from '@/store/worldStore';
import { playInteractSound, playJumpSound, playTeleportSound } from '@/utils/sound';

interface CharacterControllerProps {
  playerRef: React.RefObject<THREE.Group | null>;
  cameraYawRef: React.MutableRefObject<number>;
}

export function CharacterController({
  playerRef,
  cameraYawRef,
}: CharacterControllerProps) {
  const keysRef = useRef<Record<string, boolean>>({});
  const velocityYRef = useRef(0);
  const isGroundedRef = useRef(true);
  const [animState, setAnimState] = useState({
    isMoving: false,
    isRunning: false,
    isGrounded: true,
  });

  const hasStarted = useWorldStore((s) => s.hasStarted);
  const activeTarget = useWorldStore((s) => s.activeTarget);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      keysRef.current[code] = true;

      const state = useWorldStore.getState();
      if (!state.hasStarted) return;

      if (code === 'Escape') {
        if (state.activeTarget) {
          state.closeActiveTarget();
        } else if (state.showResumeSheet) {
          state.setShowResumeSheet(false);
        } else if (state.showControlsHelp) {
          state.setShowControlsHelp(false);
        }
        return;
      }

      if (code === 'KeyE' && !state.activeTarget && state.nearbyTarget) {
        playInteractSound();
        state.openTarget(state.nearbyTarget);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const group = playerRef.current;
    if (!group) return;

    const state = useWorldStore.getState();

    // Handle teleportation from quick-nav
    if (state.teleportTarget) {
      group.position.set(
        state.teleportTarget[0],
        state.teleportTarget[1],
        state.teleportTarget[2]
      );
      velocityYRef.current = 0;
      isGroundedRef.current = true;
      playTeleportSound();
      state.clearTeleport();
    }

    if (!state.hasStarted || state.activeTarget || state.showResumeSheet) {
      if (animState.isMoving) {
        setAnimState({ isMoving: false, isRunning: false, isGrounded: true });
      }
      return;
    }

    const keys = keysRef.current;
    const mobile = state.mobileInput;

    let forward = 0;
    let right = 0;
    if (keys['KeyW'] || keys['ArrowUp']) forward += 1;
    if (keys['KeyS'] || keys['ArrowDown']) forward -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) right += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) right -= 1;

    // Combine with mobile virtual joystick
    if (Math.abs(mobile.x) > 0.05 || Math.abs(mobile.y) > 0.05) {
      right += mobile.x;
      forward -= mobile.y;
    }

    const inputLen = Math.hypot(forward, right);
    const isMoving = inputLen > 0.05;
    const isRunning =
      Boolean(keys['ShiftLeft'] || keys['ShiftRight'] || mobile.run) && isMoving;

    const speed = isRunning ? 13.5 : 8.2;

    if (isMoving) {
      const normForward = forward / inputLen;
      const normRight = right / inputLen;

      // Camera-relative movement direction
      const yaw = cameraYawRef.current;
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);

      const moveX = -sinY * normForward + cosY * normRight;
      const moveZ = -cosY * normForward - sinY * normRight;

      const nextX = group.position.x + moveX * speed * delta;
      const nextZ = group.position.z + moveZ * speed * delta;

      const groundCheck = getWorldGroundAt(nextX, nextZ);
      if (groundCheck.walkable) {
        group.position.x = nextX;
        group.position.z = nextZ;
      } else {
        // Slide along X or Z axis if one is walkable
        const checkX = getWorldGroundAt(nextX, group.position.z);
        if (checkX.walkable) {
          group.position.x = nextX;
        } else {
          const checkZ = getWorldGroundAt(group.position.x, nextZ);
          if (checkZ.walkable) {
            group.position.z = nextZ;
          }
        }
      }

      // Smoothly rotate character toward movement direction
      const targetAngle = Math.atan2(moveX, moveZ);
      let diff = targetAngle - group.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      group.rotation.y += diff * Math.min(1, delta * 12);
    }

    // Jump & gravity
    const currentGround = getWorldGroundAt(group.position.x, group.position.z);
    const groundY = currentGround.walkable ? currentGround.groundY : 0;

    if (
      (keys['Space'] || mobile.jump) &&
      isGroundedRef.current
    ) {
      velocityYRef.current = 8.4;
      isGroundedRef.current = false;
      playJumpSound();
      if (mobile.jump) state.setMobileInput({ jump: false });
    }

    velocityYRef.current -= 22 * delta;
    group.position.y += velocityYRef.current * delta;

    if (group.position.y <= groundY) {
      group.position.y = groundY;
      velocityYRef.current = 0;
      isGroundedRef.current = true;
    }

    // Update anim state only when flags change
    if (
      animState.isMoving !== isMoving ||
      animState.isRunning !== isRunning ||
      animState.isGrounded !== isGroundedRef.current
    ) {
      setAnimState({
        isMoving,
        isRunning,
        isGrounded: isGroundedRef.current,
      });
    }

    // Update current zone
    state.setCurrentZone(currentGround.zoneId);

    // Check proximity to interactive targets
    let closest: InteractiveTarget | null = null;
    let closestDist = Infinity;
    for (const target of INTERACTIVE_TARGETS) {
      const dist = Math.hypot(
        group.position.x - target.position[0],
        group.position.z - target.position[2]
      );
      if (dist <= target.radius && dist < closestDist) {
        closest = target;
        closestDist = dist;
      }
    }
    if (state.nearbyTarget?.id !== closest?.id) {
      state.setNearbyTarget(closest);
    }

    // Sync player transform for minimap
    state.setPlayerTransform(
      [group.position.x, group.position.y, group.position.z],
      group.rotation.y
    );
  });

  return (
    <group ref={playerRef} position={[0, 0, 6]} rotation={[0, Math.PI, 0]}>
      <Player
        isMoving={animState.isMoving}
        isRunning={animState.isRunning}
        isGrounded={animState.isGrounded}
        showNameTag={hasStarted && !activeTarget}
      />
    </group>
  );
}
