"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function GridFloor() {
  const grid = useMemo(
    () => new THREE.GridHelper(20, 40, 0x222222, 0x222222),
    []
  );

  return (
    <primitive
      object={grid}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
      opacity={0.3}
    />
  );
}
