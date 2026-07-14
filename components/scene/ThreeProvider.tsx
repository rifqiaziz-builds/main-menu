"use client";

import { Suspense, lazy } from "react";

const Scene = lazy(() => import("./Scene").then((m) => ({ default: m.Scene })));

interface ThreeProviderProps {
  children?: React.ReactNode;
  enabled?: boolean;
}

export function ThreeProvider({ children, enabled = true }: ThreeProviderProps) {
  if (!enabled) return <>{children}</>;

  return (
    <Suspense fallback={null}>
      <Scene />
      {children}
    </Suspense>
  );
}
