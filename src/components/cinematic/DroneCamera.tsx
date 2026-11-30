import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface DroneCameraProps {
  progress: number;
  isReducedMotion?: boolean;
}

interface Waypoint {
  t: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

export function DroneCamera({ progress, isReducedMotion = false }: DroneCameraProps) {
  const { camera, pointer } = useThree();
  const currentPosRef = useRef(new THREE.Vector3(0, 1.4, 26));
  const currentLookRef = useRef(new THREE.Vector3(0, 1.2, 5));

  // Key cinematic waypoints along the continuous flight journey
  const waypoints = useMemo<Waypoint[]>(() => [
    { t: 0.00, pos: new THREE.Vector3(0, 1.4, 26),   look: new THREE.Vector3(0, 1.2, 5) },
    { t: 0.07, pos: new THREE.Vector3(0, 2.8, 19),   look: new THREE.Vector3(0, 2.5, -5) },
    { t: 0.14, pos: new THREE.Vector3(0, 5.2, 12),   look: new THREE.Vector3(0, 6.0, -12) },
    { t: 0.24, pos: new THREE.Vector3(-0.5, 6.8, 4), look: new THREE.Vector3(0, 6.5, -10) },
    { t: 0.32, pos: new THREE.Vector3(0, 6.5, -4),   look: new THREE.Vector3(0, 6.5, -15) },
    { t: 0.36, pos: new THREE.Vector3(0, 6.5, -10),  look: new THREE.Vector3(0, 9.0, -25) },
    { t: 0.42, pos: new THREE.Vector3(-2.5, 8.5, -18),look: new THREE.Vector3(0, 14.0, -35) },
    { t: 0.49, pos: new THREE.Vector3(2.5, 9.0, -26), look: new THREE.Vector3(0, 15.0, -35) },
    { t: 0.52, pos: new THREE.Vector3(0.5, 3.0, -36), look: new THREE.Vector3(0, -1.0, -46) },
    { t: 0.55, pos: new THREE.Vector3(0, -3.2, -46),  look: new THREE.Vector3(0, -2.5, -55) },
    { t: 0.58, pos: new THREE.Vector3(0, 3.2, -56),   look: new THREE.Vector3(0, 6.0, -75) },
    { t: 0.65, pos: new THREE.Vector3(-1.0, 4.8, -66),look: new THREE.Vector3(0, 5.0, -82) },
    { t: 0.73, pos: new THREE.Vector3(1.0, 5.2, -76), look: new THREE.Vector3(0, 5.2, -90) },
    { t: 0.76, pos: new THREE.Vector3(0, 6.0, -78),   look: new THREE.Vector3(2.0, 6.0, -70) }, // 180° sweep
    { t: 0.82, pos: new THREE.Vector3(0, 6.2, -74),   look: new THREE.Vector3(0, 7.5, -60) }, // Crimson red aurora
    { t: 0.895, pos: new THREE.Vector3(0, 7.0, -68),  look: new THREE.Vector3(0, 7.0, -85) }, // Chapter V: Golden sunrise
    { t: 0.94, pos: new THREE.Vector3(0, 8.0, -58),   look: new THREE.Vector3(0, 9.0, -90) }, // Ascending into cosmos
    { t: 1.00, pos: new THREE.Vector3(0, 10.0, -45),  look: new THREE.Vector3(0, 14.0, -95) }, // Chapter VI: Celestial Star Vault
  ], []);

  // Interpolate smoothly between waypoints for any progress value
  const targetState = useMemo(() => {
    const p = Math.min(Math.max(progress, 0), 1);

    let idx = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      if (p >= waypoints[i].t && p <= waypoints[i + 1].t) {
        idx = i;
        break;
      }
    }

    const p0 = waypoints[idx];
    const p1 = waypoints[idx + 1] || waypoints[waypoints.length - 1];
    const range = p1.t - p0.t;
    const localT = range > 0 ? (p - p0.t) / range : 0;

    // Smooth hermite / cosine ease interpolation
    const easeT = 0.5 - 0.5 * Math.cos(localT * Math.PI);

    const pos = new THREE.Vector3().lerpVectors(p0.pos, p1.pos, easeT);
    const look = new THREE.Vector3().lerpVectors(p0.look, p1.look, easeT);

    return { pos, look };
  }, [progress, waypoints]);

  useFrame((_, delta) => {
    // Add subtle cinematic drone tilt and drift from mouse pointer
    const mouseInfluence = isReducedMotion ? 0.05 : 0.45;
    const droneDriftX = pointer.x * mouseInfluence;
    const droneDriftY = pointer.y * (mouseInfluence * 0.6);

    const desiredPos = targetState.pos.clone().add(new THREE.Vector3(droneDriftX, droneDriftY, 0));
    const desiredLook = targetState.look.clone().add(new THREE.Vector3(droneDriftX * 1.5, droneDriftY * 1.5, 0));

    // Smooth camera damping
    const dampFactor = Math.min(delta * 4.5, 1);
    currentPosRef.current.lerp(desiredPos, dampFactor);
    currentLookRef.current.lerp(desiredLook, dampFactor);

    camera.position.copy(currentPosRef.current);
    camera.lookAt(currentLookRef.current);

    // Subtle drone roll angle during horizontal banking
    if (!isReducedMotion) {
      camera.rotation.z = -droneDriftX * 0.04;
    }
  });

  return null;
}
