import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface IceTerrainProps {
  tintColor?: string;
  roughness?: number;
  metalness?: number;
}

export function IceTerrain({
  tintColor = '#1e293b',
  roughness = 0.85,
  metalness = 0.15,
}: IceTerrainProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Generate procedural snow-covered terrain with gentle undulating dunes
  const geometry = useMemo(() => {
    const width = 160;
    const depth = 220;
    const widthSegments = 120;
    const depthSegments = 140;

    const geo = new THREE.PlaneGeometry(width, depth, widthSegments, depthSegments);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      vertex.fromBufferAttribute(pos, i);

      // Low rolling snowy hills and ridges
      const d1 = Math.sin(vertex.x * 0.05) * Math.cos(vertex.z * 0.04) * 2.5;
      const d2 = Math.sin(vertex.x * 0.12 + 1.2) * Math.sin(vertex.z * 0.09) * 0.8;
      const d3 = Math.cos(vertex.x * 0.02 - vertex.z * 0.03) * 3.2;

      // Keep center flight corridor smoother for drone passage
      const corridorDist = Math.abs(vertex.x);
      const flattenFactor = THREE.MathUtils.smoothstep(corridorDist, 0, 16);

      // Gentle depression where the frozen lake sits (around z = -35 to -55)
      let lakeDepression = 0;
      if (vertex.z < -25 && vertex.z > -65) {
        const lakeCenterDist = Math.hypot(vertex.x, vertex.z + 45);
        lakeDepression = THREE.MathUtils.smoothstep(lakeCenterDist, 35, 5) * 3.5;
      }

      vertex.y = (d1 + d2 + d3) * (0.3 + 0.7 * flattenFactor) - 1.5 - lakeDepression;

      pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group position={[0, -2, -20]}>
      <mesh ref={meshRef} geometry={geometry} receiveShadow>
        <meshStandardMaterial
          color={tintColor}
          roughness={roughness}
          metalness={metalness}
          wireframe={false}
          flatShading={false}
        />
      </mesh>
    </group>
  );
}
