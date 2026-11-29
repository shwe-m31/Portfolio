import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ProjectItem } from '../../data/projects';

interface HolographicProjectProps {
  project: ProjectItem;
  position: [number, number, number];
  isActive: boolean;
}

export function HolographicProject({ project, position, isActive }: HolographicProjectProps) {
  const frameRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (frameRef.current) {
      frameRef.current.position.y = position[1] + Math.sin(t * 1.5 + position[2]) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4;
      ringRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
  });

  return (
    <group ref={frameRef} position={position}>
      {/* 3D Holographic Base Pillar */}
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[1.2, 1.8, 0.4, 32]} />
        <meshStandardMaterial
          color="#064e3b"
          emissive={project.themeColor}
          emissiveIntensity={0.3}
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Holographic Projection Ring */}
      <mesh ref={ringRef} position={[0, 0, 0]}>
        <ringGeometry args={[2.8, 3.0, 48]} />
        <meshBasicMaterial
          color={project.themeColor}
          transparent
          opacity={isActive ? 0.75 : 0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Vertical Light Column */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 7, 32, 1, true]} />
        <meshBasicMaterial
          color={project.themeColor}
          transparent
          opacity={isActive ? 0.15 : 0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Point Light Illuminating Local Environment */}
      <pointLight
        color={project.themeColor}
        intensity={isActive ? 2.8 : 1.0}
        distance={14}
      />
    </group>
  );
}
