import * as THREE from 'three';

interface SunriseHorizonProps {
  progress: number;
}

export function SunriseHorizon({ progress }: SunriseHorizonProps) {
  // Sunrise becomes prominent in chapter 5 (progress > 0.85)
  const sunriseIntensity = THREE.MathUtils.smoothstep(progress, 0.82, 0.98);

  if (sunriseIntensity <= 0.01) return null;

  return (
    <group position={[0, 4, -95]}>
      {/* Warm Golden Directional / Environmental Light */}
      <directionalLight
        position={[0, 12, 10]}
        color="#fbbf24"
        intensity={sunriseIntensity * 3.5}
      />
    </group>
  );
}
