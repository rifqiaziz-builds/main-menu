"use client";

import { useEffect, useRef } from "react";
import { useBootStore } from "@/stores";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ScannerLine } from "@/components/ui/ScannerLine";
import { gsap } from "@/lib/gsap";

interface BootSequenceProps {
  onEnter: () => void;
  enterPressed: boolean;
}

export function BootSequence({ onEnter, enterPressed }: BootSequenceProps) {
  const { phase, bootLogs, bootProgress } = useBootStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const logsRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [bootLogs]);

  useEffect(() => {
    if (phase === "ready" && promptRef.current) {
      gsap.fromTo(
        promptRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, repeat: -1, yoyo: true }
      );
    }
  }, [phase]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
    >
      <ScannerLine className="top-0" />

      <div className="w-full max-w-lg px-6">
        <div
          ref={logsRef}
          className="font-mono text-xs md:text-sm leading-relaxed mb-8 h-48 overflow-y-auto"
        >
          {bootLogs.map((log, i) => (
            <div
              key={i}
              className="text-gray-400 animate-[fadeIn_0.3s_ease-in]"
            >
              <span className="text-cyan-600">[</span>
              <span className="text-gray-500">SYSTEM</span>
              <span className="text-cyan-600">]</span> {log}
            </div>
          ))}
        </div>

        <ProgressBar progress={bootProgress} className="mb-8" />

        {phase === "ready" && !enterPressed && (
          <div
            ref={promptRef}
            className="text-center cursor-pointer font-mono text-sm text-gray-400 tracking-widest uppercase"
            onClick={onEnter}
          >
            <span className="text-red-500">[</span> PRESS ENTER TO CONTINUE{" "}
            <span className="text-red-500">]</span>
          </div>
        )}

        {enterPressed && (
          <div className="text-center font-mono text-sm text-cyan-500 animate-pulse">
            Establishing Secure Connection...
          </div>
        )}
      </div>

      <div className="absolute bottom-6 left-6 font-mono text-[10px] text-gray-700 tracking-wider uppercase">
        Main Menu OS v1.0
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[10px] text-gray-700 tracking-wider">
        {bootProgress.toFixed(0)}%
      </div>
    </div>
  );
}
