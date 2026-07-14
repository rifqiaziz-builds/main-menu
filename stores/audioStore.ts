import { create } from "zustand";

interface AudioState {
  isMuted: boolean;
  volume: number;
  isLoaded: boolean;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  setLoaded: (value: boolean) => void;
}

const getInitialMuted = (): boolean => {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("main-menu-muted");
  return stored ? JSON.parse(stored) : false;
};

const getInitialVolume = (): number => {
  if (typeof window === "undefined") return 0.5;
  const stored = localStorage.getItem("main-menu-volume");
  return stored ? JSON.parse(stored) : 0.5;
};

export const useAudioStore = create<AudioState>((set) => ({
  isMuted: getInitialMuted(),
  volume: getInitialVolume(),
  isLoaded: false,

  toggleMute: () =>
    set((state) => {
      const next = !state.isMuted;
      localStorage.setItem("main-menu-muted", JSON.stringify(next));
      return { isMuted: next };
    }),

  setVolume: (volume) => {
    localStorage.setItem("main-menu-volume", JSON.stringify(volume));
    set({ volume });
  },

  setLoaded: (value) => set({ isLoaded: value }),
}));
