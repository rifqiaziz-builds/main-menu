export type MissionDifficulty = "S" | "A" | "B" | "C";
export type MissionStatus = "active" | "completed" | "archived";
export type MissionClassification =
  | "TOP SECRET"
  | "CLASSIFIED"
  | "CONFIDENTIAL"
  | "PUBLIC";

export interface Mission {
  slug: string;
  name: string;
  codename: string;
  difficulty: MissionDifficulty;
  status: MissionStatus;
  classification: MissionClassification;
  objective: string;
  description: string;
  technologies: string[];
  duration: string;
  completionDate: string;
  repository?: string;
  demo?: string;
  architecture: string;
  lessonsLearned: string[];
  image?: string;
  location: { x: number; y: number };
}
