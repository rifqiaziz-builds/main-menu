"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ScreenContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  center?: boolean;
}

const maxWidths = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export const ScreenContainer = forwardRef<
  HTMLDivElement,
  ScreenContainerProps
>(({ className, maxWidth = "lg", center = true, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "w-full px-6 md:px-12",
        maxWidths[maxWidth],
        center && "mx-auto",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ScreenContainer.displayName = "ScreenContainer";
