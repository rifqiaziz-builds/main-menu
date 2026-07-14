"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Vignette } from "@/components/ui/Vignette";
import { Scanlines } from "@/components/ui/Scanlines";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";

interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  showEffects?: boolean;
}

export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(
  ({ className, showEffects = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative min-h-screen bg-[#050505] text-white overflow-hidden",
          className
        )}
        {...props}
      >
        {showEffects && (
          <>
            <Vignette />
            <Scanlines />
            <NoiseOverlay />
          </>
        )}
        {children}
      </div>
    );
  }
);

AppShell.displayName = "AppShell";
