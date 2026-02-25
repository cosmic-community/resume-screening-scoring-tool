"use client";

import { useMemo, useState } from "react";
import type { AppSettings, JobRole, ResumeInputState, ScoreResult } from "@/types";
import { scoreResume } from "@/lib/scoring";
import RoleSelector from "@/components/RoleSelector";
import ResumeInput from "@/components/ResumeInput";
import ScoreDashboard from "@/components/ScoreDashboard";
import KeywordList from "@/components/KeywordList";
import SuggestionsPanel from "@/components/SuggestionsPanel";
import StrengthIndicator from "@/components/StrengthIndicator";

interface ResumeScoringAppProps {
  jobRoles: JobRole[];
  appSettings: AppSettings | null;
}

export default function ResumeScoringApp({ jobRoles, appSettings }: ResumeScoringAppProps) {
  const [formState, setFormState] = useState<ResumeInputState>({
    roleId: jobRoles[0]?.id || "",
    resumeText: ""
  });

  const selectedRole = jobRoles.find((role) => role.id === formState.roleId);

  const scoreResult: ScoreResult | null = useMemo(() => {
    if (!selectedRole || formState.resumeText.trim().length === 0) {
      return null;
    }
    return scoreResume(formState.resumeText, selectedRole, appSettings);
  }, [selectedRole, formState.resumeText, appSettings]);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <RoleSelector
            jobRoles={jobRoles}
            selectedRoleId={formState.roleId}
            onChange={(roleId) => setFormState((prev) => ({ ...prev, roleId }))}
          />
          <ResumeInput
            value={formState.resumeText}
            onChange={(resumeText) => setFormState((prev) => ({ ...prev, resumeText }))}
          />
        </div>
        <div className="space-y-6">
          <StrengthIndicator scoreResult={scoreResult} />
          <ScoreDashboard scoreResult={scoreResult} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <KeywordList
          title="Matched Skills"
          subtitle="Found in the resume text"
          items={scoreResult?.matchedSkills || []}
          color="green"
        />
        <KeywordList
          title="Missing Skills"
          subtitle="Consider adding these"
          items={scoreResult?.missingSkills || []}
          color="red"
        />
        <SuggestionsPanel suggestion={scoreResult?.suggestionText} />
      </div>
    </section>
  );
}