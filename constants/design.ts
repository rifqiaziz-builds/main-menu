export const COLORS = {
  black: "#050505",
  black100: "#0a0a0a",
  black200: "#121212",
  gray900: "#1a1a1a",
  gray800: "#2a2a2a",
  gray700: "#3a3a3a",
  gray400: "#8a8a8a",
  gray200: "#c0c0c0",
  gray100: "#e0e0e0",
  white: "#f5f5f5",
  red: "#dc2626",
  redMuted: "#7f1d1d",
  amber: "#d97706",
  green: "#059669",
  cyan: "#0891b2",
} as const;

export const SPACING = {
  0: "0px",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.5rem",
  6: "2rem",
  7: "2.5rem",
  8: "3rem",
  9: "4rem",
  10: "5rem",
  11: "6rem",
  12: "8rem",
  13: "10rem",
  14: "12rem",
  15: "16rem",
  16: "20rem",
  17: "24rem",
} as const;

export const TYPOGRAPHY = {
  xs: "0.625rem",
  sm: "0.75rem",
  base: "0.875rem",
  lg: "1rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "2rem",
  "4xl": "2.5rem",
  "5xl": "3.5rem",
  "6xl": "4.5rem",
  "7xl": "6rem",
} as const;

export const SHADOWS = {
  sm: "0 1px 2px rgba(0,0,0,0.5)",
  md: "0 4px 6px rgba(0,0,0,0.5)",
  lg: "0 10px 15px rgba(0,0,0,0.5)",
  xl: "0 20px 25px rgba(0,0,0,0.6)",
  glowRed: "0 0 20px rgba(220,38,38,0.3)",
  glowCyan: "0 0 20px rgba(8,145,178,0.2)",
} as const;

export const RADIUS = {
  none: "0px",
  sm: "2px",
  md: "4px",
  lg: "8px",
  xl: "12px",
  full: "9999px",
} as const;

export const GLASS = {
  bg: "rgba(10, 10, 10, 0.85)",
  border: "rgba(255, 255, 255, 0.06)",
  blur: "24px",
} as const;

export const BREAKPOINTS = {
  mobile: 640,
  tablet: 1024,
  desktop: 1280,
} as const;
