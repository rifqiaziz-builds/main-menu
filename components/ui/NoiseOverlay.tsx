"use client";

import { useSettingsStore } from "@/stores";

export function NoiseOverlay() {
  const noise = useSettingsStore((s) => s.noise);
  if (!noise) return null;
  return <div className="noise-overlay" aria-hidden="true" />;
}
