"use client";

import { useEffect, useRef } from "react";
import { animation } from "@/animations/engine";

export function MissionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current);
  }, []);

  return (
    <div ref={containerRef} className="p-8 lg:p-10 h-full overflow-y-auto">
      <h2 className="font-mono text-3xl lg:text-4xl font-bold text-white tracking-tight mb-1">
        MISSIONS
      </h2>
      <p className="font-mono text-[10px] text-gray-600 tracking-wider uppercase mb-8">
        Select Operation
      </p>

      <div className="border border-white/[0.06] rounded-sm p-6 text-center">
        <p className="font-mono text-sm text-gray-600">
          Mission briefings are being compiled.
        </p>
        <p className="font-mono text-[10px] text-gray-700 mt-2">
          Check back for operational details.
        </p>
      </div>
    </div>
  );
}
