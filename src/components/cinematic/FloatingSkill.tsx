import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SkillItem } from '../../data/skills';
import { 
  Coffee, Terminal, Code2, Database, Atom, FileCode2, Palette, Sparkles, 
  Layers, Network, Globe, ShieldCheck, Server, Cpu, Table, GitBranch, 
  GitFork, Code, HardDrive, Box, GitCommit, Binary 
} from 'lucide-react';

interface FloatingSkillProps {
  skill: SkillItem;
  position: [number, number, number];
  onSelect?: (skill: SkillItem) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Coffee,
  Terminal,
  Code2,
  Database,
  Atom,
  FileCode2,
  Palette,
  Sparkles,
  Layers,
  Network,
  Globe,
  ShieldCheck,
  Server,
  Cpu,
  Table,
  GitBranch,
  GitFork,
  Code,
  HardDrive,
  Box,
  GitCommit,
  Binary
};

export function FloatingSkill({ skill, position, onSelect }: FloatingSkillProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const IconComponent = ICON_MAP[skill.iconName] || Sparkles;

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

      {/* Floating Interactive Badge */}
      <Html
        position={[0, 0.65, 0]}
        center
        distanceFactor={18}
        style={{
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'auto',
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
        }}
      >
        <button
          onClick={() => onSelect?.(skill)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 backdrop-blur-md cursor-pointer select-none text-left ${
            hovered
              ? 'bg-purple-950/80 border-purple-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]'
              : 'bg-black/40 border-white/15 text-slate-200 hover:border-white/40'
          }`}
          aria-label={`Inspect skill: ${skill.name}`}
        >
          <span
            className="w-5 h-5 flex items-center justify-center rounded-full"
            style={{ color: skill.color }}
          >
            <IconComponent size={14} />
          </span>
          <span className="text-xs font-medium tracking-wide whitespace-nowrap">
            {skill.name}
          </span>
        </button>
      </Html>
    </group>
  );
}
