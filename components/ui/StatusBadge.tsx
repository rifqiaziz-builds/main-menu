"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type StatusType = "online" | "offline" | "away" | "active" | "warning" | "error";

interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status: StatusType;
  pulse?: boolean;
}

const statusStyles: Record<StatusType, string> = {
  online: "bg-green-600 shadow-[0_0_8px_rgba(5,150,105,0.4)]",
  offline: "bg-gray-600",
  away: "bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.4)]",
  active: "bg-cyan-600 shadow-[0_0_8px_rgba(8,145,178,0.4)]",
  warning: "bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.4)]",
  error: "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.4)]",
};

export const StatusBadge = forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ className, status, pulse = true, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        role="status"
        className={cn(
          "inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-mono uppercase tracking-wider",
          "rounded-sm border border-white/[0.08]",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-block w-1.5 h-1.5 rounded-full",
            statusStyles[status],
            pulse && "animate-pulse"
          )}
          aria-hidden="true"
        />
        {children}
      </span>
    );
  }
);

StatusBadge.displayName = "StatusBadge";
