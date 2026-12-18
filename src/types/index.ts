export type ModelCategory =
  | "general"
  | "african-language"
  | "visual"
  | "earth"
  | "creative"
  | "physical";

export type ModelStatus = "available" | "coming-soon" | "research";

export interface Model {
  id: string;
  slug: string;
  name: string;
  developer: string;
  category: ModelCategory;
  description: string;
  capabilities: string[];
  modalities: string[];
  size?: string;
  architecture?: string;
  license: string;
  hardware_requirements?: string;
  repo_url?: string;
  model_card_url?: string;
  status: ModelStatus;
  tags: string[];
  created_at: string;
}

export type ExperimentType =
  | "language"
  | "vision"
  | "voice"
  | "research"
  | "creative"
  | "earth";

export type ExperimentStatus = "draft" | "running" | "completed" | "failed";

export interface Experiment {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: ExperimentType;
  model_id?: string;
  user_id?: string;
  status: ExperimentStatus;
  is_public: boolean;
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  evaluation?: string;
  limitations?: string;
  created_at: string;
  updated_at: string;
}

export type ProjectStatus = "ideation" | "in-progress" | "completed" | "published";

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  inspiration?: string;
  models_used: string[];
  status: ProjectStatus;
  is_public: boolean;
  user_id: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface LearningResource {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  content?: string;
  reading_time_minutes?: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  created_at: string;
}

export interface UserProfile {
  id: string;
  username: string;
  display_name?: string;
  bio?: string;
  avatar_url?: string;
  website?: string;
  created_at: string;
}
