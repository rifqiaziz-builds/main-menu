"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { animation } from "@/animations/engine";
import { siteConfig } from "@/config/site";

export default function OperatorPage() {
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
              <StatusBadge status="online">Active Duty</StatusBadge>
              <span className="text-[10px] text-gray-600 tracking-wider uppercase">
                Operator Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              {siteConfig.author.name}
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mt-2 font-mono">
              {siteConfig.author.role}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <SectionFrame
              ref={(el) => {
                if (el) sectionsRef.current[0] = el;
              }}
            >
              <h2 className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">
                Biography
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                Backend engineer specializing in distributed systems, cloud
                infrastructure, and high-performance architectures. Currently
                deployed on mission-critical systems serving millions of
                requests daily.
              </p>
            </SectionFrame>

            <SectionFrame
              ref={(el) => {
                if (el) sectionsRef.current[1] = el;
              }}
            >
              <h2 className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">
                Current Status
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <span className="text-green-500 font-mono">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Availability</span>
                  <span className="text-cyan-500 font-mono">
                    {siteConfig.author.availability}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Clearance</span>
                  <span className="text-red-500 font-mono">TOP SECRET</span>
                </div>
              </div>
            </SectionFrame>
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
