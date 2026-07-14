"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: "light" | "medium" | "heavy";
  border?: boolean;
}

const intensityMap = {
  light: "bg-black/60 backdrop-blur-sm",
  medium: "bg-black/80 backdrop-blur-xl",
  heavy: "bg-black/90 backdrop-blur-2xl",
};

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, intensity = "medium", border = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          intensityMap[intensity],
          border && "border border-white/[0.06]",
          "rounded-lg",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = "GlassPanel";
