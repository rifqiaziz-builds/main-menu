"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { animation } from "@/animations/engine";
import { useAudioStore, useSettingsStore } from "@/stores";

export default function SettingsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  const { isMuted, volume, toggleMute, setVolume } = useAudioStore();
  const { scanlines, noise, toggleScanlines, toggleNoise } =
    useSettingsStore();

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
    const sections = sectionsRef.current.filter(Boolean);
    if (sections.length > 0) {
      animation.staggerGrid(sections);
    }
  }, []);

  const settings = [
    {
      label: "Audio",
      items: [
        {
          name: "Mute All Audio",
          value: isMuted,
          toggle: toggleMute,
        },
        {
          name: "Volume",
          type: "range",
          value: volume,
          onChange: (v: number) => setVolume(v),
          min: 0,
          max: 1,
          step: 0.1,
        },
      ],
    },
    {
      label: "Display",
      items: [
        {
          name: "Scanlines",
          value: scanlines,
          toggle: toggleScanlines,
        },
        {
          name: "Noise Overlay",
          value: noise,
          toggle: toggleNoise,
        },
      ],
    },
  ];

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <div className="mb-12 font-mono">
            <span className="text-[10px] text-gray-600 tracking-wider uppercase">
              System Configuration
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              SETTINGS
            </h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {settings.map((group, idx) => (
              <SectionFrame
                key={group.label}
                ref={(el) => {
                  if (el) sectionsRef.current[idx] = el;
                }}
              >
                <h2 className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">
                  {group.label}
                </h2>
                <div className="space-y-3">
                  {group.items.map((item: { name: string; value: boolean | number; toggle?: () => void; type?: string; onChange?: (v: number) => void; min?: number; max?: number; step?: number }) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between"
                    >
                      <span className="font-mono text-sm text-gray-300">
                        {item.name}
                      </span>
                      {item.toggle && item.value !== undefined ? (
                        <button
                          onClick={item.toggle}
                          className={`w-10 h-5 rounded-full transition-colors ${
                            item.value
                              ? "bg-red-600"
                              : "bg-gray-800"
                          } relative`}
                          aria-label={`Toggle ${item.name}`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                              item.value
                                ? "translate-x-5"
                                : "translate-x-0.5"
                            }`}
                          />
                        </button>
                      ) : item.type === "range" ? (
                        <input
                          type="range"
                          min={item.min}
                          max={item.max}
                          step={item.step}
                          value={Number(item.value)}
                          onChange={(e) =>
                            item.onChange!(parseFloat(e.target.value))
                          }
                          className="w-24 accent-red-600"
                          aria-label={item.name}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              </SectionFrame>
            ))}
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
