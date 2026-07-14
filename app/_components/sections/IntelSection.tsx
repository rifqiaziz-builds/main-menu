"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { skills } from "@/config/skills";

export function IntelSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const items = cardsRef.current.filter(Boolean);
    if (items.length > 0) animation.staggerGrid(items);
  }, []);

  const uniqueTech = [...new Set(skills.map((s) => s.name))].sort();

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-1">
        INTEL
      </h2>
      <p className="font-mono text-[10px] text-gray-600 tracking-wider uppercase mb-8">
        Intelligence Database
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {uniqueTech.map((tech, idx) => (
          <div
            key={tech}
            ref={(el) => { if (el) cardsRef.current[idx] = el; }}
            className="border border-white/[0.04] rounded-sm px-4 py-3 font-mono text-sm text-gray-400 hover:text-white hover:border-white/[0.12] transition-colors"
          >
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
}
