"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";
import { animation } from "@/animations/engine";
import { terminalCommands } from "@/config/terminal";
import type { TerminalOutput } from "@/types/terminal";

export default function TerminalPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<
    { input: string; output: TerminalOutput[] }[]
  >([]);
  const [currentInput, setCurrentInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    if (containerRef.current) {
      animation.pageEnter(containerRef.current);
    }
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const processCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim().toLowerCase();
      if (!trimmed) return [];

      const command = terminalCommands.find(
        (c) =>
          c.command === trimmed ||
          c.aliases?.includes(trimmed)
      );

      if (command) {
        const args = trimmed.split(" ").slice(1);
        return [command.handler(args)];
      }

      return [
        {
          type: "error" as const,
          content: `Unknown command: ${trimmed}. Type 'help' for available commands.`,
        },
      ];
    },
    []
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!currentInput.trim()) return;

      const output = processCommand(currentInput);
      setHistory((prev) => [
        ...prev,
        { input: currentInput, output },
      ]);
      setCommandHistory((prev) => [...prev, currentInput]);
      setHistoryIndex(-1);
      setCurrentInput("");
    },
    [currentInput, processCommand]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length > 0) {
          const newIndex =
            historyIndex === -1
              ? commandHistory.length - 1
              : Math.max(0, historyIndex - 1);
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex >= 0) {
          const newIndex = historyIndex + 1;
          if (newIndex >= commandHistory.length) {
            setHistoryIndex(-1);
            setCurrentInput("");
          } else {
            setHistoryIndex(newIndex);
            setCurrentInput(commandHistory[newIndex]);
          }
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const partial = currentInput.toLowerCase();
        const match = terminalCommands.find((c) =>
          c.command.startsWith(partial)
        );
        if (match) {
          setCurrentInput(match.command);
        }
      }
    },
    [currentInput, commandHistory, historyIndex]
  );

  const outputClass = (type: string) =>
    cn(
      "font-mono text-sm leading-relaxed",
      type === "error" && "text-red-500",
      type === "success" && "text-green-500",
      type === "system" && "text-cyan-500",
      type === "ascii" && "text-gray-400 whitespace-pre",
      type === "text" && "text-gray-300"
    );

  return (
    <AppShell showEffects={false}>
      <div
        ref={containerRef}
        className="fixed inset-0 bg-[#050505] flex flex-col"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06]">
          <span className="font-mono text-[10px] text-gray-600 tracking-wider uppercase">
            Terminal // Secure Shell
          </span>
          <span className="font-mono text-[10px] text-gray-700">
            v1.0
          </span>
        </div>

        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto p-4 space-y-2"
        >
          <div className="font-mono text-sm text-gray-600 mb-4">
            MAIN MENU Terminal v1.0
            <br />
            Type &apos;help&apos; for available commands.
            <br />
            ---
          </div>

          {history.map((entry, i) => (
            <div key={i}>
              <div className="font-mono text-sm text-cyan-500">
                <span className="text-gray-600">[operator@main-menu]</span>$
                {entry.input}
              </div>
              {entry.output.map((out, j) => (
                <div key={j} className={outputClass(out.type)}>
                  {out.content}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 border-t border-white/[0.06]"
        >
          <span className="font-mono text-sm text-cyan-500 shrink-0">
            <span className="text-gray-600">[operator@main-menu]</span>$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-white placeholder-gray-700"
            placeholder="Type a command..."
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
          />
        </form>
      </div>
    </AppShell>
  );
}
