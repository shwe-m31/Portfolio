import { Canvas } from '@react-three/fiber';
import { DroneCamera } from './DroneCamera';
import { CinematicLighting } from './CinematicLighting';
import { AuroraShader } from './AuroraShader';
import { SnowParticles } from './SnowParticles';
import { Stars } from './Stars';
import { IceTerrain } from './IceTerrain';
import { FrozenLake } from './FrozenLake';
import { Moon } from './Moon';
import { FloatingSkill } from './FloatingSkill';
import { SunriseHorizon } from './SunriseHorizon';
import { SKILL_CATEGORIES, SkillItem } from '../../data/skills';
import { useResponsiveQuality } from '../../hooks/useResponsiveQuality';

interface CinematicCanvasProps {
  progress: number;
  isReducedMotion: boolean;
  onSelectSkill?: (skill: SkillItem) => void;
}

export function CinematicCanvas({
  progress,
  isReducedMotion,
  onSelectSkill,
}: CinematicCanvasProps) {
  const quality = useResponsiveQuality();

  // Dynamic Aurora colors based on continuous flight progress
  const getAuroraColors = (p: number) => {
    if (p < 0.14) {
      // Frozen Beginning: Cold Ice Blue
      return { a: '#030712', b: '#1e3a8a', c: '#60a5fa', intensity: 0.9, opacity: 0.7 };
    } else if (p < 0.34) {
      // Chapter I: Pink Aurora Borealis
      return { a: '#4a044e', b: '#db2777', c: '#f472b6', intensity: 1.6, opacity: 0.95 };
    } else if (p < 0.52) {
      // Chapter II: Purple Celestial
      return { a: '#2e1065', b: '#7e22ce', c: '#c084fc', intensity: 1.4, opacity: 0.9 };
    } else if (p < 0.74) {
      // Chapter III: Emerald Green Aurora
      return { a: '#022c22', b: '#059669', c: '#34d399', intensity: 1.7, opacity: 0.95 };
    } else if (p < 0.865) {
      // Chapter IV: Crimson Red Aurora
      return { a: '#4c0519', b: '#e11d48', c: '#fb7185', intensity: 1.5, opacity: 0.9 };
    } else if (p < 0.935) {
      // Chapter V: Golden Sunrise
      return { a: '#451a03', b: '#d97706', c: '#fef08a', intensity: 1.8, opacity: 0.85 };
    } else {
      // Chapter VI: Pure black space with stars only - strictly NO aurora
      return { a: '#000000', b: '#000000', c: '#000000', intensity: 0, opacity: 0 };
    }
  };

  const isChapter6 = progress >= 0.935;
  const aurora = getAuroraColors(progress);

  // Controlled chapter visibility flags to avoid visual clutter
  const showMoon = progress >= 0.22 && progress <= 0.56;
  const showSkills3D = progress >= 0.35 && progress <= 0.53;
  const showLake = progress >= 0.44 && progress <= 0.80;
  const showSunrise = progress >= 0.84 && progress < 0.935;

  return (
    <div className="fixed inset-0 pointer-events-auto z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 1.4, 26], fov: 60, near: 0.1, far: 250 }}
        dpr={quality.dpr}
        gl={{
          antialias: !quality.isMobile,
          powerPreference: 'high-performance',
          alpha: false,
        }}
      >
        <color attach="background" args={[isChapter6 ? '#000000' : '#030511']} />
        <fog attach="fog" args={[isChapter6 ? '#000000' : '#030511', isChapter6 ? 80 : 25, isChapter6 ? 250 : 140]} />

        {/* Cinematic Drone Camera */}
        <DroneCamera progress={progress} isReducedMotion={isReducedMotion} />

        {/* Dynamic Multi-Color Lighting */}
        <CinematicLighting progress={progress} />

        {/* Celestial Star Vault - The only visual element in Chapter VI */}
        <Stars count={quality.starCount} />

        {/* Cinematic Snowfall Passing Camera (Hidden in Chapter VI pure space) */}
        {!isChapter6 && (
          <SnowParticles count={quality.snowParticleCount} speed={isReducedMotion ? 0.6 : 1.2} />
        )}

        {/* Primary Animated Aurora Ribbon Layer (Hidden in Chapter VI) */}
        {!isChapter6 && (
          <AuroraShader
            colorA={aurora.a}
            colorB={aurora.b}
            colorC={aurora.c}
            intensity={aurora.intensity}
            opacity={aurora.opacity}
            position={[0, 24, -30]}
            height={38}
            waveAmplitude={isReducedMotion ? 1.0 : 3.2}
            frequency={0.22}
          />
        )}

        {/* Secondary High-Altitude Flowing Aurora Curtain (Hidden in Chapter VI) */}
        {!isChapter6 && (
          <AuroraShader
            colorA={aurora.b}
            colorB={aurora.a}
            colorC={aurora.c}
            intensity={aurora.intensity * 0.75}
            opacity={aurora.opacity * 0.65}
            position={[10, 32, -60]}
            rotation={[0, 0.25, 0.05]}
            height={45}
            waveAmplitude={isReducedMotion ? 0.8 : 2.5}
            frequency={0.18}
          />
        )}

        {/* Continuous Snow and Ice Terrain (Hidden in Chapter VI pure deep space) */}
        {!isChapter6 && <IceTerrain />}

        {/* Chapter II Celestial Full Moon */}
        {showMoon && <Moon position={[0, 18, -35]} radius={5.8} />}

        {/* Chapter II Skill Constellations in 3D Space (Only rendered during Chapter II) */}
        {showSkills3D &&
          SKILL_CATEGORIES.map((cat) => (
            <group key={cat.name} position={cat.position}>
              {cat.skills.map((skill, sIdx) => {
                const angle = (sIdx / cat.skills.length) * Math.PI * 2;
                const radius = 1.8 + (sIdx % 2) * 0.6;
                const sx = Math.cos(angle) * radius;
                const sy = Math.sin(angle) * 1.2;
                const sz = (sIdx % 3 - 1) * 0.8;
                return (
                  <FloatingSkill
                    key={skill.id}
                    skill={skill}
                    position={[sx, sy, sz]}
                    onSelect={onSelectSkill}
                  />
                );
              })}
            </group>
          ))}

        {/* Chapter III Frozen Lake & Water Transition Zone */}
        {showLake && <FrozenLake />}

        {/* Chapter V Sunrise Horizon */}
        {showSunrise && <SunriseHorizon progress={progress} />}
      </Canvas>
    </div>
  );
}
