"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { animation } from "@/animations/engine";

interface ScannerLineProps {
  className?: string;
}

export function ScannerLine({
  className,
}: ScannerLineProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lineRef.current) {
      const tl = animation.scanline(lineRef.current);
      return () => animation.destroyTween(tl);
    }
  }, []);

  return (
    <div
      ref={lineRef}
      className={cn(
        "absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent",
        className
      )}
      style={{ top: "-1px" }}
      aria-hidden="true"
    />
  );
}
