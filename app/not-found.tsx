"use client";

import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { animation } from "@/animations/engine";
import { useEffect, useRef } from "react";

export default function NotFound() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
  }, []);

  return (
    <AppShell>
      <div
        ref={containerRef}
        className="fixed inset-0 flex flex-col items-center justify-center px-6"
      >
        <div className="font-mono text-center">
          <div className="text-[10px] text-red-600 tracking-[0.3em] uppercase mb-4">
            Access Denied
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
            404
          </h1>
          <p className="text-sm text-gray-500 mb-8 max-w-md">
            The requested sector does not exist or has been classified beyond
            your clearance level.
          </p>
          <button
            onClick={() => router.push("/")}
            className="font-mono text-xs tracking-[0.2em] uppercase text-gray-400 hover:text-white transition-colors border border-white/[0.1] px-6 py-3 rounded-sm hover:border-white/[0.3]"
          >
            Return to Main Menu
          </button>
        </div>
      </div>
    </AppShell>
  );
}
