"use client";

import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BackgroundParticlesProps {
  count?: number;
}

function createParticleSystem(count: number) {
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    vel[i] = 0.001 + Math.random() * 0.003;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

  return { positions: pos, velocities: vel, geometry: geo };
}

export function BackgroundParticles({ count = 200 }: BackgroundParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);
  const [particleSystem] = useState(() => createParticleSystem(count));
  const velocitiesRef = useRef(particleSystem.velocities);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const pos = meshRef.current.geometry.attributes.position
      .array as Float32Array;

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocitiesRef.current[i] * delta * 30;
      if (pos[i * 3 + 1] < -10) {
        pos[i * 3 + 1] = 10;
        pos[i * 3] = (Math.random() - 0.5) * 20;
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={particleSystem.geometry}>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}
