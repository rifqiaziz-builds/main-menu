"use client";

import { gsap } from "@/lib/gsap";
import { DURATION, EASE, STAGGER } from "@/constants/animation";
import { isReducedMotion } from "@/lib/utils";

class AnimationEngine {
  private reduced: boolean;

  constructor() {
    this.reduced = false;
  }

  init() {
    this.reduced = isReducedMotion();
    if (this.reduced) {
      gsap.defaults({ duration: 0 });
    }
    gsap.config({ nullTargetWarn: false });
  }

  checkReducedMotion() {
    this.reduced = isReducedMotion();
    return this.reduced;
  }

  pageEnter(target: gsap.TweenTarget, delay = 0) {
    if (this.reduced) {
      gsap.set(target, { opacity: 1, y: 0 });
      return gsap.timeline();
    }
    return gsap.fromTo(
      target,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.SLOW,
        ease: EASE.POWER4,
        delay,
      }
    );
  }

  pageExit(target: gsap.TweenTarget) {
    if (this.reduced) {
      gsap.set(target, { opacity: 0 });
      return gsap.timeline();
    }
    return gsap.to(target, {
      opacity: 0,
      scale: 0.98,
      duration: DURATION.FAST,
      ease: EASE.POWER3,
    });
  }

  menuEnter(items: gsap.TweenTarget) {
    if (this.reduced) {
      gsap.set(items, { opacity: 1, y: 0 });
      return gsap.timeline();
    }
    return gsap.fromTo(
      items,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.NORMAL,
        ease: EASE.POWER3,
        stagger: STAGGER.MENU,
      }
    );
  }

  revealText(target: gsap.TweenTarget) {
    if (this.reduced) {
      gsap.set(target, { opacity: 1, y: 0 });
      return gsap.timeline();
    }
    return gsap.fromTo(
      target,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.NORMAL,
        ease: EASE.POWER3,
      }
    );
  }

  staggerGrid(targets: gsap.TweenTarget) {
    if (this.reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return gsap.timeline();
    }
    return gsap.fromTo(
      targets,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.NORMAL,
        ease: EASE.EXPO,
        stagger: STAGGER.GRID,
      }
    );
  }

  pulse(target: gsap.TweenTarget) {
    return gsap.to(target, {
      opacity: 0.6,
      duration: DURATION.INSTANT * 2,
      yoyo: true,
      repeat: -1,
      ease: EASE.POWER1,
    });
  }

  scanline(target: gsap.TweenTarget) {
    return gsap.to(target, {
      y: "100%",
      duration: 4,
      ease: EASE.NONE,
      repeat: -1,
    });
  }

  progressBar(target: gsap.TweenTarget, duration: number) {
    return gsap.to(target, {
      scaleX: 1,
      duration,
      ease: EASE.NONE,
      transformOrigin: "left center",
    });
  }

  destroyTimeline(tl: gsap.core.Timeline | null) {
    if (tl) {
      tl.kill();
      tl.clear();
    }
  }

  destroyTween(tween: gsap.core.Tween | null) {
    if (tween) {
      tween.kill();
    }
  }
}

export const animation = new AnimationEngine();
