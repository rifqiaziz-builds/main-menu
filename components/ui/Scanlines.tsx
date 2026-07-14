"use client";

import { useSettingsStore } from "@/stores";

export function Scanlines() {
  const scanlines = useSettingsStore((s) => s.scanlines);
  if (!scanlines) return null;
  return <div className="scanlines-overlay" aria-hidden="true" />;
}
