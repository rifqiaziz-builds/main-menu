"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { useAudioStore, useSettingsStore } from "@/stores";

export function SettingsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const groupsRef = useRef<HTMLDivElement[]>([]);

  const { isMuted, volume, toggleMute, setVolume } = useAudioStore();
  const { scanlines, noise, toggleScanlines, toggleNoise } = useSettingsStore();

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const items = groupsRef.current.filter(Boolean);
    if (items.length > 0) animation.staggerGrid(items);
  }, []);

  const groups = [
    {
      label: "Audio",
      items: [
        { name: "Mute All Audio", value: isMuted, toggle: toggleMute },
        { name: "Volume", type: "range", value: volume, onChange: setVolume, min: 0, max: 1, step: 0.1 },
      ],
    },
    {
      label: "Display",
      items: [
        { name: "Scanlines", value: scanlines, toggle: toggleScanlines },
        { name: "Noise Overlay", value: noise, toggle: toggleNoise },
      ],
    },
  ];

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-8">
        SETTINGS
      </h2>

      <div className="grid gap-4">
        {groups.map((group, idx) => (
          <div
            key={group.label}
            ref={(el) => { if (el) groupsRef.current[idx] = el; }}
            className="border border-white/[0.06] rounded-sm p-5"
          >
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase mb-4">
              {group.label}
            </h3>
            <div className="space-y-3">
              {group.items.map((item: { name: string; value?: boolean | number; toggle?: () => void; type?: string; onChange?: (v: number) => void; min?: number; max?: number; step?: number }) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gray-400">{item.name}</span>
                  {item.toggle ? (
                    <button onClick={item.toggle}
                      className={`w-10 h-5 rounded-full transition-colors relative ${item.value ? "bg-red-600" : "bg-gray-800"}`}
                      aria-label={`Toggle ${item.name}`}>
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${item.value ? "translate-x-5" : "translate-x-0.5"}`} />
                    </button>
                  ) : (
                    <input type="range" min={item.min} max={item.max} step={item.step}
                      value={Number(item.value)} onChange={(e) => item.onChange!(parseFloat(e.target.value))}
                      className="w-24 accent-red-600" aria-label={item.name} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
