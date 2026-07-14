"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { skills } from "@/config/skills";

const categoryColors: Record<string, string> = {
  primary: "border-red-900/30 text-red-500",
  secondary: "border-cyan-900/30 text-cyan-500",
  equipment: "border-green-900/30 text-green-500",
  tool: "border-amber-900/30 text-amber-500",
};

export function LoadoutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const groupsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const groups = groupsRef.current.filter(Boolean);
    if (groups.length > 0) animation.staggerGrid(groups);
  }, []);

  const grouped = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.slot]) acc[skill.slot] = [];
      acc[skill.slot].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  const slotLabels: Record<string, string> = {
    primary: "PRIMARY WEAPON",
    secondary: "SECONDARY WEAPON",
    equipment: "EQUIPMENT",
    tool: "TOOLS",
  };

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-1">
        LOADOUT
      </h2>
      <p className="font-mono text-[10px] text-gray-600 tracking-wider uppercase mb-8">
        Equipment Inventory
      </p>

      <div className="grid gap-5">
        {Object.entries(grouped).map(([slot, slotSkills], idx) => (
          <div
            key={slot}
            ref={(el) => { if (el) groupsRef.current[idx] = el; }}
          >
            <h3 className={`font-mono text-[10px] tracking-[0.2em] uppercase mb-3 ${categoryColors[slot]?.split(" ")[1] ?? "text-gray-500"}`}>
              {slotLabels[slot] ?? slot.toUpperCase()}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {slotSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between p-3 border border-white/[0.04] rounded-sm hover:border-white/[0.12] transition-colors"
                >
                  <div>
                    <div className="font-mono text-sm text-white">{skill.name}</div>
                    <div className="font-mono text-[9px] text-gray-600 mt-0.5">{skill.description}</div>
                  </div>
                  <div className="font-mono text-[10px] text-gray-600">{skill.level}%</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
