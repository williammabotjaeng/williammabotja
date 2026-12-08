"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { Group } from "three";

function OrbitalObject({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x += (state.pointer.y * 0.2 - group.current.rotation.x) * 0.025;
  });

  return (
    <group ref={group} rotation={[0.2, 0.2, -0.15]}>
      <mesh>
        <icosahedronGeometry args={[1.45, 4]} />
        <meshStandardMaterial color="#26337e" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.46, 2]} />
        <meshBasicMaterial color="#a7b9ff" wireframe transparent opacity={0.22} />
      </mesh>
      {[0, 1, 2].map((index) => (
        <mesh key={index} rotation={[Math.PI / 2.7 + index * 0.65, index * 0.7, index * 0.35]}>
          <torusGeometry args={[2 + index * 0.25, 0.006, 8, 160]} />
          <meshBasicMaterial color={index === 1 ? "#c4a0ff" : "#899bff"} transparent opacity={0.55} />
        </mesh>
      ))}
      <mesh position={[2.1, 0.8, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#d3c4ff" />
      </mesh>
    </group>
  );
}

export default function OrbitalScene() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <div className="orbital-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6.8], fov: 42 }} dpr={[1, 1.5]} frameloop={reducedMotion ? "demand" : "always"} fallback={<div className="orbital-fallback" />}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 4, 5]} color="#c6d0ff" intensity={3} />
        <pointLight position={[-3, -1, 2]} color="#a45aff" intensity={25} />
        <OrbitalObject reducedMotion={reducedMotion} />
        <Stars radius={40} depth={20} count={500} factor={2} saturation={0} fade speed={reducedMotion ? 0 : 0.3} />
      </Canvas>
    </div>
  );
}
