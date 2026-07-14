/* eslint-disable react-hooks/immutability */
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { lerp } from "@/lib/utils";

export function CameraController() {
  const { camera } = useThree();
  const targetRef = useRef({ x: 0, y: 0 });

  useFrame(({ pointer }) => {
    targetRef.current.x = pointer.x * 0.2;
    targetRef.current.y = -pointer.y * 0.1;

    camera.position.x = lerp(
      camera.position.x,
      targetRef.current.x,
      0.05
    );
    camera.position.y = lerp(
      camera.position.y,
      targetRef.current.y,
      0.05
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}
