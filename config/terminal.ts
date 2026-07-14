import type { TerminalCommand } from "@/types/terminal";

export const terminalCommands: TerminalCommand[] = [
  {
    command: "help",
    description: "Display available commands",
    handler: () => ({
      type: "system",
      content: [
        "Available commands:",
        "",
        "  about       - Display operator information",
        "  skills      - List technical proficiencies",
        "  projects    - Show mission history",
        "  github      - Open GitHub profile",
        "  linkedin    - Open LinkedIn profile",
        "  contact     - Display contact information",
        "  resume      - Download operator resume",
        "  clear       - Clear terminal output",
        "  sudo        - Escalate privileges",
        "  neofetch    - Display system information",
        "  help        - Show this message",
      ].join("\n"),
    }),
  },
  {
    command: "about",
    description: "Display operator information",
    handler: () => ({
      type: "text",
      content: [
        "OPERATOR: M. RIFQI AZIZ",
        "ROLE: Backend Engineer",
        "STATUS: ONLINE // ACTIVE",
        "CLASSIFICATION: TOP SECRET",
        "",
        "Specializing in distributed systems, cloud infrastructure,",
        "and high-performance backend architectures.",
      ].join("\n"),
    }),
    aliases: ["whoami", "info"],
  },
  {
    command: "skills",
    description: "List technical proficiencies",
    handler: () => ({
      type: "text",
      content: [
        "PRIMARY WEAPON: Python",
        "SECONDARY WEAPON: Go",
        "",
        "EQUIPMENT:",
        "  - Docker / Kubernetes",
        "  - PostgreSQL / MongoDB / Redis",
        "  - AWS / Cloudflare",
        "  - FastAPI / NodeJS",
        "  - Linux / NGINX",
      ].join("\n"),
    }),
    aliases: ["loadout", "tech"],
  },
  {
    command: "projects",
    description: "Show mission history",
    handler: () => ({
      type: "text",
      content: [
        "MISSION HISTORY:",
        "",
        "  Use 'mission select' in the main menu",
        "  for detailed classified briefings.",
      ].join("\n"),
    }),
    aliases: ["missions"],
  },
  {
    command: "github",
    description: "Open GitHub profile",
    handler: () => {
      window.open("https://github.com/username", "_blank");
      return { type: "success", content: "Opening GitHub profile..." };
    },
  },
  {
    command: "linkedin",
    description: "Open LinkedIn profile",
    handler: () => {
      window.open("https://linkedin.com/in/username", "_blank");
      return { type: "success", content: "Opening LinkedIn profile..." };
    },
  },
  {
    command: "contact",
    description: "Display contact information",
    handler: () => ({
      type: "text",
      content: [
        "HQ COMMUNICATION CHANNELS:",
        "",
        "  Email:     operator@main-menu.dev",
        "  GitHub:    github.com/username",
        "  LinkedIn:  linkedin.com/in/username",
      ].join("\n"),
    }),
  },
  {
    command: "resume",
    description: "Download operator resume",
    handler: () => ({
      type: "system",
      content: "Initiating secure file transfer...\nCLASSIFIED: Contact operator directly for credentials.",
    }),
    aliases: ["cv"],
  },
  {
    command: "clear",
    description: "Clear terminal output",
    handler: () => ({
      type: "system",
      content: "",
    }),
  },
  {
    command: "sudo",
    description: "Escalate privileges",
    handler: () => ({
      type: "error",
      content: "ACCESS DENIED: Insufficient clearance level.\nThis incident has been reported.",
    }),
  },
  {
    command: "neofetch",
    description: "Display system information",
    handler: () => ({
      type: "ascii",
      content: [
        "        .---.         OPERATOR@MAIN-MENU",
        "       /     \\        -------------------",
        "       \\.@-@./         OS: Main Menu OS v1.0",
        "       }  \`  {         Kernel: Backend Engine 24.04",
        "      /  \`-'  \\        Uptime: 47 days, 6 hours",
        "     /  /---\\  \\       Shell: /terminal",
        "     \\/       \\/       Resolution: Classified",
        "      |       |        CPU: Quantum v3",
        "      |       |        Memory: 64GB ECC",
        "      {       }        Status: OPERATIONAL",
        "       \\     /",
        "        '---'",
      ].join("\n"),
    }),
    aliases: ["sysinfo", "info", "status"],
  },
];
