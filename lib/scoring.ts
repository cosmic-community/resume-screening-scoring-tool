import type { AppSettings, JobRole, ScoreResult, SkillItem } from "@/types";

interface NormalizeResult {
  text: string;
  words: string[];
}

function normalizeText(text: string): NormalizeResult {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const words = cleaned.split(/\s+/).filter(Boolean);
  return { text: cleaned, words };
}

function countOccurrences(text: string, keyword: string): number {
  if (!keyword) {
    return 0;
  }
  const regex = new RegExp(`\\b${keyword.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`, "gi");
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

function getStrengthLabel(score: number, settings: AppSettings | null): string {
  const levels = settings?.metadata?.strength_levels;
  if (!levels || levels.length === 0) {
    if (score >= 85) return "Excellent";
    if (score >= 70) return "Good";
    if (score >= 40) return "Average";
    return "Poor";
  }

  const matched = levels.find((level) => score >= level.min && score < level.max);
  if (matched) return matched.label;
  return levels[levels.length - 1]?.label || "Unknown";
}

function getSuggestionText(missing: SkillItem[]): string {
  if (!missing || missing.length === 0) {
    return "Great job! Your resume already covers the key skills for this role.";
  }
  const topMissing = [...missing].sort((a, b) => b.weight - a.weight).slice(0, 3);
  const names = topMissing.map((skill) => skill.skill).join(", ");
  return `Adding ${names} experience will improve your score.`;
}

export function scoreResume(
  resumeText: string,
  role: JobRole,
  settings: AppSettings | null
): ScoreResult {
  const normalized = normalizeText(resumeText);
  const skills = role.metadata?.skills_json || [];
  const totalWeight = skills.reduce((sum, skill) => sum + (skill.weight || 0), 0);

  const matchedSkills: SkillItem[] = [];
  const missingSkills: SkillItem[] = [];
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  let matchedWeight = 0;
  let frequencyBonus = 0;

  skills.forEach((skill) => {
    const targets = [skill.skill, ...(skill.synonyms || [])]
      .filter(Boolean)
      .map((item) => item.toLowerCase());

    const matches = targets.some((target) => normalized.text.includes(target.toLowerCase()));

    if (matches) {
      matchedSkills.push(skill);
      matchedWeight += skill.weight || 0;
      matchedKeywords.push(skill.skill);
    } else {
      missingSkills.push(skill);
      missingKeywords.push(skill.skill);
    }

    const occurrences = targets.reduce((sum, target) => sum + countOccurrences(normalized.text, target), 0);
    if (occurrences > 1) {
      const perOccurrence = settings?.metadata?.frequency_bonus?.per_occurrence_bonus ?? 1;
      frequencyBonus += (occurrences - 1) * perOccurrence;
    }
  });

  const frequencySettings = settings?.metadata?.frequency_bonus;
  if (frequencySettings?.enabled === false) {
    frequencyBonus = 0;
  } else if (frequencySettings?.max_bonus !== undefined) {
    frequencyBonus = Math.min(frequencyBonus, frequencySettings.max_bonus);
  }

  const experienceKeywords = settings?.metadata?.experience_bonus_keywords || [];
  const hasExperience = experienceKeywords.some((keyword) => normalized.text.includes(keyword.toLowerCase()));
  const experienceBonus = hasExperience ? 3 : 0;

  const baseScore = totalWeight > 0 ? (matchedWeight / totalWeight) * 100 : 0;
  const finalScore = Math.min(100, Math.round(baseScore + frequencyBonus + experienceBonus));

  return {
    score: finalScore,
    strengthLabel: getStrengthLabel(finalScore, settings),
    matchedSkills,
    missingSkills,
    matchedKeywords,
    missingKeywords,
    frequencyBonus,
    experienceBonus,
    suggestionText: getSuggestionText(missingSkills),
    matchPercentage: Math.round(baseScore)
  };
}