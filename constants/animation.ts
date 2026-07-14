export const DURATION = {
  INSTANT: 0.15,
  FAST: 0.3,
  NORMAL: 0.5,
  SLOW: 0.8,
  CINEMATIC: 1.5,
  BOOT: 4.0,
} as const;

export const EASE = {
  POWER1: "power1.out",
  POWER3: "power3.out",
  POWER4: "power4.out",
  EXPO: "expo.out",
  ELASTIC: "elastic.out(1, 0.3)",
  ANTICIPATE: "back.out(1.7)",
  NONE: "none",
} as const;

export const STAGGER = {
  MENU: 0.08,
  CARDS: 0.12,
  LIST: 0.05,
  GRID: 0.03,
  TEXT: 0.02,
} as const;
