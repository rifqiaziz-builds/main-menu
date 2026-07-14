"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { animation } from "@/animations/engine";
import { skills } from "@/config/skills";

export default function IntelPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
    const items = gridRef.current.filter(Boolean);
    if (items.length > 0) {
      animation.staggerGrid(items);
    }
  }, []);

  const uniqueTech = [...new Set(skills.map((s) => s.name))].sort();

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <div className="mb-12 font-mono">
            <span className="text-[10px] text-gray-600 tracking-wider uppercase">
              Intelligence Database
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              INTEL
            </h1>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {uniqueTech.map((tech, idx) => (
              <SectionFrame
                key={tech}
                ref={(el) => {
                  if (el) gridRef.current[idx] = el;
                }}
                padded={false}
              >
                <div className="p-3 font-mono text-sm text-gray-300 hover:text-white transition-colors cursor-default">
                  {tech}
                </div>
              </SectionFrame>
            ))}
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
