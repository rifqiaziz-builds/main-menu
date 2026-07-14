import { create } from "zustand";
import type { MenuSection } from "@/types/store";

interface MenuState {
  activeMenu: MenuSection;
  previousMenu: MenuSection;
  isTransitioning: boolean;
  navigate: (section: MenuSection) => void;
  setTransitioning: (value: boolean) => void;
  goBack: () => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  activeMenu: null,
  previousMenu: null,
  isTransitioning: false,

  navigate: (section) =>
    set((state) => ({
      previousMenu: state.activeMenu,
      activeMenu: section,
      isTransitioning: true,
    })),

  setTransitioning: (value) => set({ isTransitioning: value }),

  goBack: () =>
    set((state) => ({
      activeMenu: state.previousMenu,
      previousMenu: null,
      isTransitioning: true,
    })),
}));
