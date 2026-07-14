"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { siteConfig } from "@/config/site";

export function OperatorSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const items = itemsRef.current.filter(Boolean);
    if (items.length > 0) animation.staggerGrid(items);
  }, []);

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <div className="mb-8">
        <StatusBadge status="online">Active Duty</StatusBadge>
      </div>
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-1">
        {siteConfig.author.name}
      </h2>
      <p className="font-mono text-sm text-gray-500 uppercase tracking-wider mb-8">
        {siteConfig.author.role}
      </p>

      <div className="grid gap-4">
        <div
          ref={(el) => { if (el) itemsRef.current[0] = el; }}
          className="border border-white/[0.06] rounded-sm p-5"
        >
          <h3 className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase mb-3">
            Biography
          </h3>
          <p className="font-mono text-sm text-gray-400 leading-relaxed">
            Backend engineer specializing in distributed systems, cloud
            infrastructure, and high-performance architectures. Currently
            deployed on mission-critical systems serving millions of
            requests daily.
          </p>
        </div>

        <div
          ref={(el) => { if (el) itemsRef.current[1] = el; }}
          className="border border-white/[0.06] rounded-sm p-5"
        >
          <h3 className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase mb-3">
            Current Status
          </h3>
          <div className="space-y-2 font-mono text-sm">
            {[
              ["Status", "ONLINE", "text-green-500"],
              ["Availability", siteConfig.author.availability, "text-cyan-500"],
              ["Clearance", "TOP SECRET", "text-red-500"],
            ].map(([label, value, color]) => (
              <div key={label} className="flex justify-between">
                <span className="text-gray-600">{label}</span>
                <span className={color}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
