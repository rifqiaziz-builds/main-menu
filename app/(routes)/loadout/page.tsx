"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { animation } from "@/animations/engine";
import { skills } from "@/config/skills";

const categoryLabels: Record<string, string> = {
  primary: "PRIMARY WEAPON",
  secondary: "SECONDARY WEAPON",
  equipment: "EQUIPMENT",
  tool: "TOOLS",
};

const categoryColors: Record<string, string> = {
  primary: "text-red-500 border-red-900/50",
  secondary: "text-cyan-500 border-cyan-900/50",
  equipment: "text-green-500 border-green-900/50",
  tool: "text-amber-500 border-amber-900/50",
};

export default function LoadoutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
    const sections = sectionsRef.current.filter(Boolean);
    if (sections.length > 0) {
      animation.staggerGrid(sections);
    }
  }, []);

  const grouped = skills.reduce(
    (acc, skill) => {
      const slot = skill.slot;
      if (!acc[slot]) acc[slot] = [];
      acc[slot].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <div className="mb-12 font-mono">
            <span className="text-[10px] text-gray-600 tracking-wider uppercase">
              Equipment Inventory
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              LOADOUT
            </h1>
          </div>

          <div className="grid gap-8">
            {Object.entries(grouped).map(([slot, slotSkills], idx) => (
              <SectionFrame
                key={slot}
                ref={(el) => {
                  if (el) sectionsRef.current[idx] = el;
                }}
              >
                <h2
                  className={`font-mono text-xs tracking-[0.2em] uppercase mb-4 ${
                    categoryColors[slot]?.split(" ")[0] ?? "text-gray-400"
                  }`}
                >
                  {categoryLabels[slot] ?? slot.toUpperCase()}
                </h2>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {slotSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-3 border border-white/[0.04] rounded-sm hover:border-white/[0.12] transition-colors group"
                    >
                      <div>
                        <div className="font-mono text-sm text-white">
                          {skill.name}
                        </div>
                        <div className="font-mono text-[10px] text-gray-600 mt-0.5">
                          {skill.description}
                        </div>
                      </div>
                      <div className="font-mono text-xs text-gray-600">
                        {skill.level}%
                      </div>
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
