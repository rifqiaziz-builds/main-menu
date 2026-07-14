"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { animation } from "@/animations/engine";

export default function MissionsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
  }, []);

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <div className="mb-12 font-mono">
            <span className="text-[10px] text-gray-600 tracking-wider uppercase">
              Mission Select
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              OPERATIONS
            </h1>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <SectionFrame>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs tracking-[0.15em] text-gray-500 uppercase">
                  Mission Data
                </span>
                <span className="font-mono text-[10px] text-cyan-600 border border-cyan-900/50 px-2 py-0.5 rounded-sm">
                  COMING SOON
                </span>
              </div>
              <p className="text-sm text-gray-500 font-mono">
                Mission briefings are being compiled. Check back for
                operational details.
              </p>
            </SectionFrame>
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
