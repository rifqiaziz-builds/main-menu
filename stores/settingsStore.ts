import { create } from "zustand";

interface SettingsState {
  reducedMotion: boolean;
  scanlines: boolean;
  noise: boolean;
  toggleReducedMotion: () => void;
  toggleScanlines: () => void;
  toggleNoise: () => void;
}

const getInitial = (key: string, defaultValue: boolean): boolean => {
  if (typeof window === "undefined") return defaultValue;
  const stored = localStorage.getItem(`main-menu-${key}`);
  return stored ? JSON.parse(stored) : defaultValue;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  reducedMotion: getInitial("reducedMotion", false),
  scanlines: getInitial("scanlines", true),
  noise: getInitial("noise", true),

  toggleReducedMotion: () =>
    set((state) => {
      const next = !state.reducedMotion;
      localStorage.setItem("main-menu-reducedMotion", JSON.stringify(next));
      return { reducedMotion: next };
    }),

  toggleScanlines: () =>
    set((state) => {
      const next = !state.scanlines;
      localStorage.setItem("main-menu-scanlines", JSON.stringify(next));
      return { scanlines: next };
    }),

  toggleNoise: () =>
    set((state) => {
      const next = !state.noise;
      localStorage.setItem("main-menu-noise", JSON.stringify(next));
      return { noise: next };
    }),
}));
