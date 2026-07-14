"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import { CameraController } from "./CameraController";
import { BackgroundParticles } from "./BackgroundParticles";
import { GridFloor } from "./GridFloor";

export function Scene() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor("#050505");
        }}
      >
        <AdaptiveDpr pixelated />
        <Preload all />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <CameraController />
        <BackgroundParticles count={300} />
        <GridFloor />
      </Canvas>
    </div>
  );
}
