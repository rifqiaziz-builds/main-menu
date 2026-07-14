import { DURATION, EASE, STAGGER } from "@/constants/animation";

export const MENU_ENTER = {
  duration: DURATION.NORMAL,
  ease: EASE.POWER3,
  stagger: STAGGER.MENU,
  y: 24,
  opacity: 0,
};

export const MENU_EXIT = {
  duration: DURATION.FAST,
  ease: EASE.POWER1,
  stagger: STAGGER.MENU,
  y: -12,
  opacity: 0,
};

export const PAGE_ENTER = {
  duration: DURATION.SLOW,
  ease: EASE.POWER4,
  y: 48,
  opacity: 0,
};

export const PAGE_EXIT = {
  duration: DURATION.FAST,
  ease: EASE.POWER3,
  opacity: 0,
  scale: 0.98,
};

export const TEXT_REVEAL = {
  duration: DURATION.NORMAL,
  ease: EASE.POWER3,
  y: 32,
  opacity: 0,
};

export const CARD_ENTER = {
  duration: DURATION.NORMAL,
  ease: EASE.EXPO,
  stagger: STAGGER.CARDS,
  y: 32,
  opacity: 0,
};

export const MODAL_ENTER = {
  duration: DURATION.SLOW,
  ease: EASE.ANTICIPATE,
  scale: 0.92,
  opacity: 0,
};

export const MODAL_EXIT = {
  duration: DURATION.FAST,
  ease: EASE.POWER3,
  scale: 0.96,
  opacity: 0,
};
