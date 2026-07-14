"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { animation } from "@/animations/engine";

interface ProgressBarProps {
  progress: number;
  className?: string;
  animated?: boolean;
}

export function ProgressBar({
  progress,
  className,
  animated = true,
}: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current && animated) {
      animation.progressBar(barRef.current, 0.3);
    }
  }, [progress, animated]);

  return (
    <div
      className={cn(
        "w-full h-[2px] bg-gray-800 overflow-hidden",
        className
      )}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        ref={barRef}
        className="h-full bg-white origin-left"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
