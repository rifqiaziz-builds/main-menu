"use client";

import { useEffect } from "react";
import { animation } from "@/animations/engine";
import { useSettingsStore } from "@/stores";

export function Providers({ children }: { children: React.ReactNode }) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);

  useEffect(() => {
    animation.init();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      animation.checkReducedMotion();
    }
  }, [reducedMotion]);

  return <>{children}</>;
}
