import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SkillItem } from '../../data/skills';

interface FloatingSkillProps {
  skill: SkillItem;
  position: [number, number, number];
  onSelect?: (skill: SkillItem) => void;
}

export function FloatingSkill({ skill, position, onSelect }: FloatingSkillProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() + position[0] * 2;
    // Gentle floating bob and orbit
    meshRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.25;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.9) * 0.15;
    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.rotation.x = t * 0.3;
  });

  return (
    <group position={position}>
      {/* 3D Celestial Star / Crystal */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onSelect?.(skill)}
      >
        <octahedronGeometry args={[hovered ? 0.45 : 0.35, 0]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={hovered ? 0.9 : 0.4}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}
