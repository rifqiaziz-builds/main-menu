"use client";

import { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { animation } from "@/animations/engine";

export default function MissionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const slug = params.slug as string;

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
  }, []);

  return (
    <AppShell>
      <ScreenContainer>
        <div ref={containerRef} className="py-16 md:py-24">
          <button
            onClick={() => router.back()}
            className="font-mono text-xs tracking-wider text-gray-500 hover:text-white transition-colors mb-8 uppercase"
          >
            &lt; Back to Operations
          </button>
          <div className="font-mono text-sm text-gray-500">
            Mission: {slug}
          </div>
        </div>
      </ScreenContainer>
    </AppShell>
  );
}
