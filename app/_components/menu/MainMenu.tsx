"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MENU_ITEMS } from "@/constants/routes";
import { animation } from "@/animations/engine";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";
import { OperatorSection } from "@/app/_components/sections/OperatorSection";
import { MissionsSection } from "@/app/_components/sections/MissionsSection";
import { LoadoutSection } from "@/app/_components/sections/LoadoutSection";
import { RecordSection } from "@/app/_components/sections/RecordSection";
import { IntelSection } from "@/app/_components/sections/IntelSection";
import { TerminalSection } from "@/app/_components/sections/TerminalSection";
import { ContactSection } from "@/app/_components/sections/ContactSection";
import { SettingsSection } from "@/app/_components/sections/SettingsSection";

type SectionKey = "character" | "operator" | "missions" | "loadout" | "record" | "intel" | "terminal" | "contact" | "settings";

const sectionComponents: Record<SectionKey, React.ComponentType | null> = {
  character: null,
  operator: OperatorSection,
  missions: MissionsSection,
  loadout: LoadoutSection,
  record: RecordSection,
  intel: IntelSection,
  terminal: TerminalSection,
  contact: ContactSection,
  settings: SettingsSection,
};

const menuToSection: Record<string, SectionKey> = {
  "/operator": "operator",
  "/missions": "missions",
  "/loadout": "loadout",
  "/record": "record",
  "/intel": "intel",
  "/terminal": "terminal",
  "/contact": "contact",
  "/settings": "settings",
};

export function MainMenu() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState<SectionKey>("character");

  useEffect(() => {
    if (containerRef.current) animation.pageEnter(containerRef.current, 0.3);
    if (headerRef.current) animation.revealText(headerRef.current);
    const items = itemsRef.current.filter(Boolean) as HTMLElement[];
    if (items.length > 0) animation.menuEnter(items);
    if (footerRef.current) animation.revealText(footerRef.current);
  }, []);

  const handleSelect = useCallback((route: string) => {
    const section = menuToSection[route];
    if (section) {
      setActiveSection(section);
    }
  }, []);

  const handleBack = useCallback(() => {
    setActiveSection("character");
  }, []);

  const ActiveComponent = activeSection !== "character" ? sectionComponents[activeSection] : null;

  return (
    <div ref={containerRef} className="fixed inset-0 flex">
      <div className="relative w-[380px] lg:w-[420px] h-full flex flex-col justify-center px-10 lg:px-14 border-r border-white/[0.06] bg-black/60 backdrop-blur-xl z-10">

        <div ref={headerRef} className="mb-14">
          <div className="flex items-center gap-3 mb-1">
            <StatusBadge status="online" pulse={false}>ACTIVE</StatusBadge>
            <span className="font-mono text-[10px] text-gray-700 tracking-wider uppercase">Secure Link</span>
          </div>
          <h1 className="font-mono text-xs tracking-[0.3em] text-gray-500 uppercase mb-3">
            Main Menu
          </h1>
          <div className="w-12 h-[1px] bg-red-600/60" />
        </div>

        <nav className="flex flex-col gap-1" role="menubar" aria-label="Main navigation">
          {MENU_ITEMS.map((item, index) => {
            const section = menuToSection[item.route];
            const isActive = activeSection === section;

            return (
              <button
                key={item.route}
                ref={(el) => { itemsRef.current[index] = el; }}
                onClick={() => handleSelect(item.route)}
                className={cn(
                  "group relative flex items-center gap-4 px-0 py-3 font-mono text-sm tracking-[0.15em] uppercase transition-colors duration-150 text-left focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2",
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                )}
                role="menuitem"
                tabIndex={0}
              >
                <span className={cn(
                  "text-[10px] w-5 text-right shrink-0 font-mono transition-colors duration-300",
                  isActive ? "text-red-500" : "text-gray-700 group-hover:text-gray-500"
                )}>
                  {item.shortcut.padStart(2, "\u00A0")}
                </span>
                <span className="relative">
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-px left-0 h-[1px] bg-red-500 transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </span>
                {isActive && (
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-red-500 shadow-[0_0_6px_rgba(220,38,38,0.6)]" />
                )}
              </button>
            );
          })}
        </nav>

        {activeSection !== "character" && (
          <button
            onClick={handleBack}
            className="mt-8 font-mono text-[10px] tracking-wider text-gray-600 hover:text-white transition-colors text-left uppercase"
          >
            &lt; Back to Character
          </button>
        )}

        <div ref={footerRef} className="mt-auto mb-12 space-y-1.5">
          <div className="font-mono text-[10px] text-gray-700 tracking-wider flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
            Operator: M. RIFQI AZIZ
          </div>
          <div className="font-mono text-[10px] text-gray-700 tracking-wider">
            Classification: TOP SECRET
          </div>
        </div>

        <div className="absolute bottom-6 left-10 lg:left-14 font-mono text-[9px] text-gray-800 tracking-wider uppercase">
          Main Menu OS // v1.0
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden bg-[#050505]">
        {ActiveComponent ? (
          <div className="w-full h-full">
            <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 py-3">
              <button onClick={handleBack} className="font-mono text-[9px] text-gray-700 hover:text-gray-500 transition-colors uppercase tracking-wider">
                &lt; Back
              </button>
              <span className="font-mono text-[9px] text-gray-800 uppercase tracking-wider">
                {activeSection.toUpperCase()}
              </span>
            </div>
            <ActiveComponent />
          </div>
        ) : (
          <CharacterPanel />
        )}
      </div>
    </div>
  );
}

function CharacterPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoState, setVideoState] = useState<"loading" | "visible" | "playing" | "ended">("loading");
  const playedRef = useRef(false);

  useEffect(() => {
    if (panelRef.current) animation.pageEnter(panelRef.current, 0.5);
  }, []);

  useEffect(() => {
    if (hudRef.current) {
      const items = hudRef.current.querySelectorAll(".hud-item");
      animation.staggerGrid(items);
    }
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const handleCanPlay = () => {
      setVideoState("visible");
      if (!playedRef.current) {
        playedRef.current = true;
        el.play().then(() => setVideoState("playing")).catch(() => {});
      }
    };

    const handleEnded = () => setVideoState("ended");

    el.addEventListener("canplay", handleCanPlay);
    el.addEventListener("ended", handleEnded);

    if (el.readyState >= 3) {
      handleCanPlay();
    }

    return () => {
      el.removeEventListener("canplay", handleCanPlay);
      el.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div ref={panelRef} className="relative w-full h-full">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none z-10" />

      <div className="relative w-full h-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src="/character/intro.mp4"
          poster="/character/poster.png"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 pointer-events-none z-[2]">
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 space-y-3">
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="font-mono text-[10px] text-gray-600 tracking-[0.2em] uppercase mb-1">Operator</div>
                <div className="font-mono text-2xl font-bold text-white tracking-wider">M. RIFQI AZIZ</div>
                <div className="font-mono text-xs text-gray-500 uppercase tracking-wider mt-0.5">Backend Engineer</div>
              </div>
              <div className="border border-white/[0.1] px-4 py-2 rounded-sm text-center">
                <div className="font-mono text-[10px] text-gray-600 tracking-wider">LVL</div>
                <div className="font-mono text-2xl font-bold text-white">47</div>
              </div>
            </div>

            <div ref={hudRef} className="grid grid-cols-3 gap-4">
              <div className="hud-item space-y-1">
                <div className="flex justify-between font-mono text-[9px] text-gray-500 uppercase tracking-wider"><span>Health</span><span>100%</span></div>
                <div className="h-[3px] bg-gray-900/80 rounded-full overflow-hidden"><div className="h-full w-full bg-gradient-to-r from-red-600 to-red-500 rounded-full" /></div>
              </div>
              <div className="hud-item space-y-1">
                <div className="flex justify-between font-mono text-[9px] text-gray-500 uppercase tracking-wider"><span>Armor</span><span>85%</span></div>
                <div className="h-[3px] bg-gray-900/80 rounded-full overflow-hidden"><div className="h-full w-5/6 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full" /></div>
              </div>
              <div className="hud-item space-y-1">
                <div className="flex justify-between font-mono text-[9px] text-gray-500 uppercase tracking-wider"><span>Stamina</span><span>92%</span></div>
                <div className="h-[3px] bg-gray-900/80 rounded-full overflow-hidden"><div className="h-full w-[92%] bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-full" /></div>
              </div>
            </div>
          </div>

          <div className="absolute top-6 right-6">
            <div className="hud-item font-mono text-[10px] text-gray-700 uppercase tracking-wider border border-white/[0.04] px-3 py-2 rounded-sm">
              <div className="text-gray-600 text-[9px] mb-0.5">PRIMARY</div>
              <div className="text-gray-300">Python</div>
            </div>
          </div>

          <div className="absolute top-6 left-6 text-left">
            <div className="hud-item font-mono text-[10px] text-gray-700 uppercase tracking-wider">
              <div>Status: <span className="text-green-600">ONLINE</span></div>
              <div>Missions: <span className="text-white">12</span></div>
            </div>
          </div>

          <div className="absolute top-6 left-1/2 -translate-x-1/2">
            <div className="font-mono text-[9px] text-gray-700 tracking-[0.3em] uppercase flex items-center gap-2">
              {videoState === "playing" && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              )}
              {videoState === "playing" ? "REC" : videoState === "ended" ? "FEED // CAPTURED" : "FEED // STANDBY"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
