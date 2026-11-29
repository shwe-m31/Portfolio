import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FrozenLakeProps {
  tintColor?: string;
}

export function FrozenLake({ tintColor = '#0d9488' }: FrozenLakeProps) {
  const waterRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waterRef.current) {
      // Subtle surface wave undulation
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.roughness = 0.1 + Math.sin(t * 0.8) * 0.05;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group position={[0, -2.8, -48]}>
      {/* Lake water/ice mirror plane */}
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[28, 64]} />
        <meshStandardMaterial
          color={tintColor}
          roughness={0.12}
          metalness={0.88}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Subtle glowing ice shoreline ring */}
      <group ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0, 0.05]}>
          <ringGeometry args={[26.5, 28.5, 64]} />
          <meshBasicMaterial
            color="#5eead4"
            transparent
            opacity={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Underwater depth light pillar */}
      <pointLight position={[0, -2, 0]} color="#14b8a6" intensity={2.5} distance={20} />
    </group>
  );
}
