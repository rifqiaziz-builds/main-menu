export const ROUTES = {
  HOME: "/",
  OPERATOR: "/operator",
  MISSIONS: "/missions",
  LOADOUT: "/loadout",
  RECORD: "/record",
  INTEL: "/intel",
  TERMINAL: "/terminal",
  CONTACT: "/contact",
  SETTINGS: "/settings",
} as const;

export const MENU_ITEMS = [
  { label: "OPERATOR PROFILE", route: ROUTES.OPERATOR, shortcut: "1" },
  { label: "MISSION SELECT", route: ROUTES.MISSIONS, shortcut: "2" },
  { label: "LOADOUT", route: ROUTES.LOADOUT, shortcut: "3" },
  { label: "COMBAT RECORD", route: ROUTES.RECORD, shortcut: "4" },
  { label: "INTEL DATABASE", route: ROUTES.INTEL, shortcut: "5" },
  { label: "TERMINAL", route: ROUTES.TERMINAL, shortcut: "6" },
  { label: "HQ COMMUNICATION", route: ROUTES.CONTACT, shortcut: "7" },
  { label: "SETTINGS", route: ROUTES.SETTINGS, shortcut: "8" },
] as const;
