"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function HeartMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0;
    const y = 0;
    shape.moveTo(x, y + 0.35);
    shape.bezierCurveTo(x, y + 0.35, x - 0.1, y, x - 0.55, y);
    shape.bezierCurveTo(x - 1.15, y, x - 1.15, y + 0.7, x - 1.15, y + 0.7);
    shape.bezierCurveTo(x - 1.15, y + 1.15, x - 0.65, y + 1.55, x, y + 2.05);
    shape.bezierCurveTo(x + 0.65, y + 1.55, x + 1.15, y + 1.15, x + 1.15, y + 0.7);
    shape.bezierCurveTo(x + 1.15, y + 0.7, x + 1.15, y, x + 0.55, y);
    shape.bezierCurveTo(x + 0.1, y, x, y + 0.35, x, y + 0.35);

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.45,
      bevelEnabled: true,
      bevelSegments: 6,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    });
    extrude.center();
    extrude.scale(0.55, 0.55, 0.55);
    return extrude;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.35;
    meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={1.4}>
      <mesh ref={meshRef} geometry={geometry} castShadow>
        <MeshDistortMaterial
          color="#e11d48"
          roughness={0.25}
          metalness={0.35}
          distort={0.15}
          speed={1.5}
        />
      </mesh>
      <pointLight position={[2, 2, 3]} intensity={1.2} color="#fda4af" />
      <pointLight position={[-2, -1, 2]} intensity={0.6} color="#fb7185" />
    </Float>
  );
}

export function FloatingHeart() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        <HeartMesh />
      </Canvas>
    </div>
  );
}
