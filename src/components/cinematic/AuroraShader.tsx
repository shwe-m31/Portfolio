import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { auroraVertexShader } from '../../shaders/auroraVertexShader';
import { auroraFragmentShader } from '../../shaders/auroraFragmentShader';

interface AuroraShaderProps {
  colorA: string;
  colorB: string;
  colorC: string;
  intensity?: number;
  speed?: number;
  height?: number;
  waveAmplitude?: number;
  frequency?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  opacity?: number;
}

export function AuroraShader({
  colorA,
  colorB,
  colorC,
  intensity = 1.2,
  speed = 1.0,
  height = 30,
  waveAmplitude = 2.5,
  frequency = 0.25,
  position = [0, 15, -20],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  opacity = 0.85,
}: AuroraShaderProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSpeed: { value: speed },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
    uColorC: { value: new THREE.Color(colorC) },
    uIntensity: { value: intensity },
    uWaveAmplitude: { value: waveAmplitude },
    uFrequency: { value: frequency },
    uCurtainScale: { value: 1.8 },
    uOpacity: { value: opacity }
  }), []);

  // Update target colors smoothly
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value += delta;

    // Smooth color interpolation
    const targetA = new THREE.Color(colorA);
    const targetB = new THREE.Color(colorB);
    const targetC = new THREE.Color(colorC);
    
    mat.uniforms.uColorA.value.lerp(targetA, delta * 2.0);
    mat.uniforms.uColorB.value.lerp(targetB, delta * 2.0);
    mat.uniforms.uColorC.value.lerp(targetC, delta * 2.0);

    mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(mat.uniforms.uIntensity.value, intensity, delta * 2.0);
    mat.uniforms.uOpacity.value = THREE.MathUtils.lerp(mat.uniforms.uOpacity.value, opacity, delta * 2.0);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      {/* Curved curtain ribbon geometry */}
      <planeGeometry args={[120, height, 90, 40]} />
      <shaderMaterial
        vertexShader={auroraVertexShader}
        fragmentShader={auroraFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
