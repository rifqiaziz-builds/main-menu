"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const items = itemsRef.current.filter(Boolean);
    if (items.length > 0) animation.staggerGrid(items);
  }, []);

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <div className="mb-2">
        <StatusBadge status="active">Communications Open</StatusBadge>
      </div>
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-8">
        CONTACT
      </h2>

      <div className="grid gap-4">
        <div ref={(el) => { if (el) itemsRef.current[0] = el; }} className="border border-white/[0.06] rounded-sm p-5">
          <h3 className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase mb-4">
            Secure Channels
          </h3>
          <div className="space-y-3">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 font-mono text-sm text-gray-400 hover:text-white transition-colors">
              <span className="text-[9px] text-gray-700">[01]</span> GitHub
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 font-mono text-sm text-gray-400 hover:text-white transition-colors">
              <span className="text-[9px] text-gray-700">[02]</span> LinkedIn
            </a>
          </div>
        </div>

        <div ref={(el) => { if (el) itemsRef.current[1] = el; }} className="border border-white/[0.06] rounded-sm p-5">
          <h3 className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase mb-4">
            Direct Transmission
          </h3>
          <p className="font-mono text-sm text-gray-600">
            For secure communications, use the channels above or submit a
            transmission request via the terminal interface.
          </p>
        </div>
      </div>
    </div>
  );
}
