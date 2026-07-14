"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { animation } from "@/animations/engine";

export default function RecordPage() {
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

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <div className="mb-12 font-mono">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status="active">Live Data</StatusBadge>
              <span className="text-[10px] text-gray-600 tracking-wider uppercase">
                Combat Record
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              RECORD
            </h1>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { label: "Missions Completed", value: "--" },
              { label: "Lines of Code", value: "--" },
              { label: "Uptime", value: "--" },
            ].map((stat, idx) => (
              <SectionFrame
                key={stat.label}
                ref={(el) => {
                  if (el) sectionsRef.current[idx] = el;
                }}
              >
                <div className="text-center">
                  <div className="text-3xl md:text-5xl font-bold text-white font-mono">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-gray-600 tracking-wider uppercase mt-2">
                    {stat.label}
                  </div>
                </div>
              </SectionFrame>
            ))}
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
