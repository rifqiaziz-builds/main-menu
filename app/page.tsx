"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ThreeProvider } from "@/components/scene/ThreeProvider";
import { Providers } from "@/components/layout/Providers";
import { useBootStore } from "@/stores";
import { BootSequence } from "@/app/_components/boot/BootSequence";
import { MainMenu } from "@/app/_components/menu/MainMenu";

export default function Home() {
  const phase = useBootStore((s) => s.phase);
  const startBoot = useBootStore((s) => s.startBoot);
  const bootStartedRef = useRef(false);

  useEffect(() => {
    if (!bootStartedRef.current) {
      bootStartedRef.current = true;
      startBoot();
    }
  }, [startBoot]);

  const [showMenu, setShowMenu] = useState(false);
  const [enterPressed, setEnterPressed] = useState(false);
  const enterPressedRef = useRef(false);

  const handleActivate = useCallback(() => {
    if (phase === "ready" && !enterPressedRef.current) {
      enterPressedRef.current = true;
      setEnterPressed(true);
      setTimeout(() => setShowMenu(true), 1500);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "ready") {
      const handler = () => {
        handleActivate();
      };
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [phase, handleActivate]);

  return (
    <Providers>
      <AppShell>
        <ThreeProvider enabled={showMenu}>
          {!showMenu ? (
            <BootSequence onEnter={handleActivate} enterPressed={enterPressed} />
          ) : (
            <MainMenu />
          )}
        </ThreeProvider>
      </AppShell>
    </Providers>
  );
}
