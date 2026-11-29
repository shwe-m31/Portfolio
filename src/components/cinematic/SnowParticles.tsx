import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SnowParticlesProps {
  count?: number;
  areaSize?: [number, number, number];
  speed?: number;
  cameraZ?: number;
}

// Generate a smooth circular particle texture to replace the default square point appearance
function createCircleTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return new THREE.Texture();
  }

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Texture();

  const center = 64;
  const radius = 60;

  const gradient = ctx.createRadialGradient(center, center, 0, center, center, radius);
  gradient.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  gradient.addColorStop(0.65, 'rgba(255, 255, 255, 1.0)');
  gradient.addColorStop(0.85, 'rgba(255, 255, 255, 0.7)');
  gradient.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

// Check if coordinates lie within the moon sphere or its camera sightline corridor
function isInsideMoonOrViewCone(x: number, y: number, z: number): boolean {
  // 1. Direct 3D intersection with moon sphere at [0, 18, -35] (radius 5.8)
  const dx = x;
  const dy = y - 18;
  const dz = z - (-35);
  if (dx * dx + dy * dy + dz * dz < 6.5 * 6.5) {
    return true;
  }

  // 2. Line of sight corridor from camera flight path to the moon
  if (z > -35 && z < 10) {
    const t = (z - (-35)) / 45; // 0 at moon (z=-35), 1 at z=10
    const coneCenterY = 18 * (1 - t) + 7.5 * t;
    const coneRadius = 6.2 * (1 - t * 0.35);
    if (x * x + (y - coneCenterY) * (y - coneCenterY) < coneRadius * coneRadius) {
      return true;
    }
  }

  return false;
}

export function SnowParticles({
  count = 2000,
  areaSize = [80, 50, 120],
  speed = 1.2,
}: SnowParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const circleTexture = useMemo(() => createCircleTexture(), []);

  useEffect(() => {
    return () => {
      circleTexture.dispose();
    };
  }, [circleTexture]);

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      let x = (Math.random() - 0.5) * areaSize[0];
      let y = Math.random() * areaSize[1] - 5;
      let z = (Math.random() - 0.5) * areaSize[2] - 25;

      while (isInsideMoonOrViewCone(x, y, z)) {
        x = (Math.random() - 0.5) * areaSize[0];
        y = Math.random() * areaSize[1] - 5;
        z = (Math.random() - 0.5) * areaSize[2] - 25;
      }

      pos[i * 3 + 0] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      vel[i * 3 + 0] = (Math.random() - 0.5) * 0.4;
      vel[i * 3 + 1] = -(Math.random() * 0.8 + 0.6) * speed;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    return [pos, vel];
  }, [count, areaSize, speed]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Apply subtle horizontal wind and gravity
      array[i * 3 + 0] += Math.sin(array[i * 3 + 1] * 0.05 + delta) * 0.02 + velocities[i * 3 + 0] * delta;
      array[i * 3 + 1] += velocities[i * 3 + 1] * delta * 2.5;
      array[i * 3 + 2] += velocities[i * 3 + 2] * delta;

      // Wrap around bounds so snowfall is infinite
      if (array[i * 3 + 1] < -6) {
        let x = (Math.random() - 0.5) * areaSize[0];
        const y = areaSize[1] - 5;
        let z = (Math.random() - 0.5) * areaSize[2] - 25;

        while (isInsideMoonOrViewCone(x, y, z)) {
          x = (Math.random() - 0.5) * areaSize[0];
          z = (Math.random() - 0.5) * areaSize[2] - 25;
        }

        array[i * 3 + 0] = x;
        array[i * 3 + 1] = y;
        array[i * 3 + 2] = z;
      } else if (isInsideMoonOrViewCone(array[i * 3 + 0], array[i * 3 + 1], array[i * 3 + 2])) {
        // Gently divert particle outside the moon's visible silhouette
        const sign = array[i * 3 + 0] >= 0 ? 1 : -1;
        array[i * 3 + 0] += sign * 6.5;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color="#ffffff"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        map={circleTexture}
      />
    </points>
  );
}
