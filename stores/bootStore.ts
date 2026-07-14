import { create } from "zustand";
import type { BootPhase } from "@/types/store";

interface BootState {
  phase: BootPhase;
  bootProgress: number;
  bootLogs: string[];
  setPhase: (phase: BootPhase) => void;
  setBootProgress: (progress: number) => void;
  addBootLog: (log: string) => void;
  startBoot: () => Promise<void>;
  reset: () => void;
}

const BOOT_LOGS = [
  "Initializing Core Modules...",
  "Loading System Kernel...",
  "Establishing Secure Network Connection...",
  "Initializing Backend Protocol Stack...",
  "Loading AI Inference Modules...",
  "Configuring Security Parameters...",
  "Scanning Infrastructure Topology...",
  "Validating Cryptographic Signatures...",
  "Authenticating Visitor Credentials...",
  "Access Granted.",
];

export const useBootStore = create<BootState>((set, get) => ({
  phase: "idle",
  bootProgress: 0,
  bootLogs: [],

  setPhase: (phase) => set({ phase }),
  setBootProgress: (progress) => set({ bootProgress: progress }),
  addBootLog: (log) =>
    set((state) => ({ bootLogs: [...state.bootLogs, log] })),

  startBoot: async () => {
    set({ phase: "booting", bootLogs: [], bootProgress: 0 });

    for (let i = 0; i < BOOT_LOGS.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 400 + Math.random() * 300));
      get().addBootLog(BOOT_LOGS[i]);
      set({ bootProgress: ((i + 1) / BOOT_LOGS.length) * 100 });
    }

    set({ phase: "authenticating" });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ phase: "ready" });
  },

  reset: () =>
    set({
      phase: "idle",
      bootProgress: 0,
      bootLogs: [],
    }),
}));
