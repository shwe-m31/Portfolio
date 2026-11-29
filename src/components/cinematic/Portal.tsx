import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PortalProps {
  position?: [number, number, number];
  scale?: number;
}

export function Portal({ position = [0, 6.5, -8], scale = 1.0 }: PortalProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.4;
      outerRingRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.6;
      innerRingRef.current.rotation.x = Math.cos(t * 0.3) * 0.15;
    }
    if (coreRef.current) {
      const scalePulse = 1 + Math.sin(t * 1.5) * 0.06;
      coreRef.current.scale.set(scalePulse, scalePulse, scalePulse);
    }
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Outer Ethereal Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[4.2, 0.08, 16, 100]} />
        <meshBasicMaterial
          color="#c084fc"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Inner Violet Swirl Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[3.8, 0.06, 16, 80]} />
        <meshBasicMaterial
          color="#f472b6"
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Portal Disc / Gateway Horizon */}
      <mesh ref={coreRef}>
        <circleGeometry args={[3.7, 64]} />
        <meshBasicMaterial
          color="#581c87"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glowing atmospheric beacon point light */}
      <pointLight color="#d946ef" intensity={3} distance={15} />
    </group>
  );
}
