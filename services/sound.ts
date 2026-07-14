import { Howl, type HowlOptions } from "howler";
import { useAudioStore } from "@/stores/audioStore";

type SoundName =
  | "hover"
  | "click"
  | "whoosh"
  | "impact"
  | "ambient"
  | "terminalKey"
  | "boot";

class SoundService {
  private sounds: Map<SoundName, Howl> = new Map();
  private ambientId: number | null = null;
  private initialized = false;

  init() {
    if (this.initialized) return;
    this.initialized = true;

    this.register("hover", "/audio/hover.mp3", { volume: 0.3 });
    this.register("click", "/audio/click.mp3", { volume: 0.5 });
    this.register("whoosh", "/audio/whoosh.mp3", { volume: 0.4 });
    this.register("impact", "/audio/impact.mp3", { volume: 0.6 });
    this.register("ambient", "/audio/ambient.mp3", { loop: true, volume: 0.15 });
    this.register("terminalKey", "/audio/terminal-key.mp3", { volume: 0.2 });
    this.register("boot", "/audio/boot.mp3", { volume: 0.5 });
  }

  private register(name: SoundName, src: string, options?: Partial<HowlOptions>) {
    const howl = new Howl({
      src: [src],
      format: ["mp3"],
      ...options,
    });
    this.sounds.set(name, howl);
  }

  play(name: SoundName) {
    const { isMuted } = useAudioStore.getState();
    if (isMuted) return;

    const sound = this.sounds.get(name);
    if (sound) {
      sound.play();
    }
  }

  playHover() {
    this.play("hover");
  }

  playClick() {
    this.play("click");
  }

  playWhoosh() {
    this.play("whoosh");
  }

  playImpact() {
    this.play("impact");
  }

  playKey() {
    this.play("terminalKey");
  }

  startAmbient() {
    const ambient = this.sounds.get("ambient");
    if (ambient && this.ambientId === null) {
      this.ambientId = ambient.play();
    }
  }

  stopAmbient() {
    if (this.ambientId !== null) {
      const ambient = this.sounds.get("ambient");
      if (ambient) {
        ambient.stop(this.ambientId);
      }
      this.ambientId = null;
    }
  }

  setVolume(volume: number) {
    this.sounds.forEach((sound) => {
      sound.volume(volume);
    });
  }

  mute() {
    this.sounds.forEach((sound) => {
      sound.volume(0);
    });
  }

  unmute() {
    const { volume } = useAudioStore.getState();
    this.setVolume(volume);
  }

  destroy() {
    this.stopAmbient();
    this.sounds.forEach((sound) => {
      sound.unload();
    });
    this.sounds.clear();
    this.initialized = false;
  }
}

export const soundService = new SoundService();
