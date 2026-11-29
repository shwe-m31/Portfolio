import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SnowParticlesProps {
  count?: number;
  areaSize?: [number, number, number];
  speed?: number;
  cameraZ?: number;
}

export function SnowParticles({
  count = 2000,
  areaSize = [80, 50, 120],
  speed = 1.2,
}: SnowParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * areaSize[0];
      pos[i * 3 + 1] = Math.random() * areaSize[1] - 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * areaSize[2] - 25;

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
        array[i * 3 + 1] = areaSize[1] - 5;
        array[i * 3 + 0] = (Math.random() - 0.5) * areaSize[0];
        array[i * 3 + 2] = (Math.random() - 0.5) * areaSize[2] - 25;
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
      />
    </points>
  );
}
