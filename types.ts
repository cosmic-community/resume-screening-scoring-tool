export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
}

export interface SkillItem {
  skill: string;
  weight: number;
  synonyms?: string[];
}

export interface JobRole extends CosmicObject {
  type?: "job-roles";
  metadata: {
    role_name?: string;
    summary?: string;
    skills_json?: SkillItem[];
  };
}

export interface StrengthLevel {
  label: string;
  min: number;
  max: number;
}

export interface FrequencyBonusSettings {
  enabled?: boolean;
  per_occurrence_bonus?: number;
  max_bonus?: number;
}

export interface AppSettings extends CosmicObject {
  type?: "app-settings";
  metadata: {
    strength_levels?: StrengthLevel[];
    experience_bonus_keywords?: string[];
    frequency_bonus?: FrequencyBonusSettings;
  };
}

export interface ScoreResult {
  score: number;
  strengthLabel: string;
  matchedSkills: SkillItem[];
  missingSkills: SkillItem[];
  matchedKeywords: string[];
  missingKeywords: string[];
  frequencyBonus: number;
  experienceBonus: number;
  suggestionText: string;
  matchPercentage: number;
}

export interface ResumeInputState {
  roleId: string;
  resumeText: string;
}