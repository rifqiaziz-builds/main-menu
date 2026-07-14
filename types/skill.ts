export type SkillCategory = "language" | "framework" | "tool" | "platform" | "database" | "cloud";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number;
  description: string;
  slot: "primary" | "secondary" | "equipment" | "tool";
  icon?: string;
}
