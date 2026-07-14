"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface SectionFrameProps extends HTMLAttributes<HTMLDivElement> {
  borderColor?: string;
  padded?: boolean;
}

export const SectionFrame = forwardRef<HTMLDivElement, SectionFrameProps>(
  ({ className, borderColor = "border-white/[0.06]", padded = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "border",
          borderColor,
          padded && "p-6 md:p-8",
          "rounded-sm",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

SectionFrame.displayName = "SectionFrame";
