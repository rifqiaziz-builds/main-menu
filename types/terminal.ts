export interface TerminalCommand {
  command: string;
  description: string;
  handler: (args: string[]) => TerminalOutput;
  aliases?: string[];
}

export interface TerminalOutput {
  type: "text" | "error" | "success" | "system" | "ascii";
  content: string;
  delay?: number;
}

export interface TerminalHistoryEntry {
  input: string;
  output: TerminalOutput[];
  timestamp: number;
}
