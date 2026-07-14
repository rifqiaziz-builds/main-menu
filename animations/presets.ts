import { gsap } from "@/lib/gsap";
import { DURATION, EASE, STAGGER } from "@/constants/animation";

export function staggerFadeIn(
  targets: gsap.TweenTarget,
  options?: {
    duration?: number;
    ease?: string;
    stagger?: number;
    y?: number;
  }
) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: options?.y ?? 24 },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? DURATION.NORMAL,
      ease: options?.ease ?? EASE.POWER3,
      stagger: options?.stagger ?? STAGGER.MENU,
    }
  );
}

export function staggerFadeOut(
  targets: gsap.TweenTarget,
  options?: { duration?: number; ease?: string; stagger?: number; y?: number }
) {
  return gsap.to(targets, {
    opacity: 0,
    y: options?.y ?? -12,
    duration: options?.duration ?? DURATION.FAST,
    ease: options?.ease ?? EASE.POWER1,
    stagger: options?.stagger ?? STAGGER.MENU,
  });
}

export function scaleIn(
  target: gsap.TweenTarget,
  options?: { duration?: number; ease?: string }
) {
  return gsap.fromTo(
    target,
    { scale: 0.92, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: options?.duration ?? DURATION.SLOW,
      ease: options?.ease ?? EASE.ANTICIPATE,
    }
  );
}

export function typewriter(
  target: HTMLElement,
  text: string,
  options?: { speed?: number; delay?: number }
) {
  const tl = gsap.timeline({ delay: options?.delay ?? 0 });
  const chars = text.split("");

  target.textContent = "";
  target.style.visibility = "visible";

  chars.forEach((char, i) => {
    tl.call(
      () => {
        target.textContent += char;
      },
      [],
      i * (options?.speed ?? 0.04)
    );
  });

  return tl;
}

export function progressFill(
  target: gsap.TweenTarget,
  duration: number,
  options?: { ease?: string }
) {
  return gsap.to(target, {
    scaleX: 1,
    duration,
    ease: options?.ease ?? EASE.NONE,
    transformOrigin: "left center",
  });
}

export function pulse(
  target: gsap.TweenTarget,
  options?: { duration?: number; min?: number; max?: number }
) {
  return gsap.to(target, {
    opacity: options?.max ?? 1,
    scale: 1.05,
    duration: options?.duration ?? DURATION.INSTANT * 2,
    yoyo: true,
    repeat: -1,
    ease: EASE.POWER1,
  });
}
