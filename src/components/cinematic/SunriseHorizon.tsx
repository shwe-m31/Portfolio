import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SunriseHorizonProps {
  progress: number;
}

export function SunriseHorizon({ progress }: SunriseHorizonProps) {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Sunrise becomes prominent in chapter 5 (progress > 0.85)
  const sunriseIntensity = THREE.MathUtils.smoothstep(progress, 0.82, 0.98);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 1.0) * 0.04;
      glowRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  if (sunriseIntensity <= 0.01) return null;

  return (
    <group position={[0, 4, -95]}>
      {/* Rising Sun Sphere */}
      <mesh ref={sunRef} position={[0, 4, 0]}>
        <sphereGeometry args={[7, 32, 32]} />
        <meshBasicMaterial
          color="#fef08a"
          transparent
          opacity={sunriseIntensity}
        />
      </mesh>

      {/* Radiant Sun Glow Disc */}
      <mesh ref={glowRef} position={[0, 4, -1]}>
        <planeGeometry args={[65, 45]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={sunriseIntensity * 0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Mountain Silhouettes along the Sunrise Horizon */}
      <mesh position={[0, -2, 5]} rotation={[0, 0, 0]}>
        <planeGeometry args={[120, 16]} />
        <meshBasicMaterial
          color="#1a0f07"
          transparent
          opacity={sunriseIntensity * 0.9}
        />
      </mesh>

      {/* Warm Golden Directional / Environmental Light */}
      <directionalLight
        position={[0, 12, 10]}
        color="#fbbf24"
        intensity={sunriseIntensity * 3.5}
      />
    </group>
  );
}
