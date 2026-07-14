"use client";

import { useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { animation } from "@/animations/engine";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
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
              <StatusBadge status="active">Communications Open</StatusBadge>
              <span className="text-[10px] text-gray-600 tracking-wider uppercase">
                HQ Communication
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2">
              CONTACT
            </h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <SectionFrame
              ref={(el) => {
                if (el) sectionsRef.current[0] = el;
              }}
            >
              <h2 className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">
                Secure Channels
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors font-mono"
                >
                  <span className="text-[10px] text-gray-600">[01]</span>
                  GitHub
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors font-mono"
                >
                  <span className="text-[10px] text-gray-600">[02]</span>
                  LinkedIn
                </a>
              </div>
            </SectionFrame>

            <SectionFrame
              ref={(el) => {
                if (el) sectionsRef.current[1] = el;
              }}
            >
              <h2 className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase mb-4">
                Direct Transmission
              </h2>
              <p className="text-sm text-gray-500 font-mono">
                For secure communications, use the channels above or submit a
                transmission request via the terminal interface.
              </p>
            </SectionFrame>
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
