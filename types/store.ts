export type BootPhase =
  | "idle"
  | "booting"
  | "loading"
  | "authenticating"
  | "ready"
  | "menu";

export type MenuSection =
  | "main"
  | "operator"
  | "missions"
  | "loadout"
  | "record"
  | "intel"
  | "terminal"
  | "contact"
  | "settings"
  | null;
