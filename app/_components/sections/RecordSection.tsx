"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function RecordSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
    const items = statsRef.current.filter(Boolean);
    if (items.length > 0) animation.staggerGrid(items);
  }, []);

  const stats = [
    { label: "Missions Completed", value: "--" },
    { label: "Lines of Code", value: "--" },
    { label: "Uptime", value: "--" },
  ];

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <div className="mb-2">
        <StatusBadge status="active">Live Data</StatusBadge>
      </div>
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-8">
        RECORD
      </h2>

      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            ref={(el) => { if (el) statsRef.current[idx] = el; }}
            className="border border-white/[0.06] rounded-sm p-6 text-center"
          >
            <div className="font-mono text-3xl lg:text-4xl font-bold text-white">
              {stat.value}
            </div>
            <div className="font-mono text-[9px] text-gray-600 tracking-wider uppercase mt-2">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
