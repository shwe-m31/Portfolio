import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MoonProps {
  position?: [number, number, number];
  radius?: number;
}

export function Moon({ position = [0, 18, -35], radius = 6 }: MoonProps) {
  const moonRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (moonRef.current) {
      moonRef.current.rotation.y = t * 0.02;
    }
    if (haloRef.current) {
      const pulse = 1 + Math.sin(t * 0.8) * 0.03;
      haloRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group position={position}>
      {/* Core Full Moon Sphere */}
      <mesh ref={moonRef}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#fdf4ff"
          emissive="#d8b4fe"
          emissiveIntensity={0.45}
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Atmospheric Moonlight Halo */}
      <mesh ref={haloRef}>
        <planeGeometry args={[radius * 4.5, radius * 4.5]} />
        <meshBasicMaterial
          color="#c084fc"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Primary Moonlight Casting Directional & Point Light */}
      <pointLight color="#f3e8ff" intensity={4.5} distance={60} decay={2} />
    </group>
  );
}
