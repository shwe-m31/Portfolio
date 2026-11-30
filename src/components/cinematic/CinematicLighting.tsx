import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CinematicLightingProps {
  progress: number;
}

export function CinematicLighting({ progress }: CinematicLightingProps) {
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    if (!ambientLightRef.current || !keyLightRef.current) return;

    // Calculate environmental color targets along continuous scroll journey
    let ambientHex = '#0a1026';
    let keyHex = '#60a5fa';
    let keyIntensity = 1.2;

    if (progress < 0.14) {
      // Frozen Beginning: Cold deep blue & ice white
      ambientHex = '#060d24';
      keyHex = '#93c5fd';
      keyIntensity = 1.0;
    } else if (progress < 0.34) {
      // About: Pink & Magenta glow
      const t = (progress - 0.14) / 0.20;
      ambientHex = t > 0.5 ? '#1a0b2e' : '#140c24';
      keyHex = '#f472b6';
      keyIntensity = 1.5;
    } else if (progress < 0.52) {
      // Skills: Purple & Moonlight Violet
      ambientHex = '#150a2a';
      keyHex = '#c084fc';
      keyIntensity = 1.4;
    } else if (progress < 0.74) {
      // Projects: Deep Black & Emerald Green / Teal
      ambientHex = '#041f1a';
      keyHex = '#10b981';
      keyIntensity = 1.6;
    } else if (progress < 0.865) {
      // Achievements: Crimson Red & Rose
      ambientHex = '#240810';
      keyHex = '#f43f5e';
      keyIntensity = 1.5;
    } else if (progress < 0.935) {
      // Chapter V: Golden sunrise & amber warmth
      ambientHex = '#2d1808';
      keyHex = '#f59e0b';
      keyIntensity = 2.2;
    } else {
      // Chapter VI: Pure black space with stars only - neutral monochromatic light
      ambientHex = '#000000';
      keyHex = '#ffffff';
      keyIntensity = 0.35;
    }

    const targetAmbient = new THREE.Color(ambientHex);
    const targetKey = new THREE.Color(keyHex);

    ambientLightRef.current.color.lerp(targetAmbient, 0.08);
    keyLightRef.current.color.lerp(targetKey, 0.08);
    keyLightRef.current.intensity = THREE.MathUtils.lerp(keyLightRef.current.intensity, keyIntensity, 0.08);
  });

  const isChapter6 = progress >= 0.935;

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.8} />
      <directionalLight
        ref={keyLightRef}
        position={[15, 25, 20]}
        intensity={1.2}
        castShadow
      />
      {/* Subtle rim light - deactivated in Chapter VI to keep pure black background */}
      <directionalLight
        position={[-15, 10, -20]}
        color={isChapter6 ? '#000000' : '#38bdf8'}
        intensity={isChapter6 ? 0 : 0.4}
      />
    </>
  );
}
