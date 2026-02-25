import type { ScoreResult } from "@/types";

interface ScoreDashboardProps {
  scoreResult: ScoreResult | null;
}

export default function ScoreDashboard({ scoreResult }: ScoreDashboardProps) {
  if (!scoreResult) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-slate-600">
        Enter resume content to view the scoring dashboard.
      </div>
    );
  }

  const matchedCount = scoreResult.matchedSkills.length;
  const missingCount = scoreResult.missingSkills.length;
  const totalCount = matchedCount + missingCount;
  const matchedPercent = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Relevance Score</h3>
        <p className="text-sm text-slate-600">Weighted score + bonuses</p>
        <div className="mt-4">
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-blue-600">{scoreResult.score}%</span>
            <span className="text-sm text-slate-500">Match score</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${scoreResult.score}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-sm text-slate-500">Frequency Bonus</p>
          <p className="text-xl font-semibold text-slate-900">
            +{scoreResult.frequencyBonus} pts
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-sm text-slate-500">Experience Bonus</p>
          <p className="text-xl font-semibold text-slate-900">
            +{scoreResult.experienceBonus} pts
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div
          className="w-20 h-20 rounded-full"
          style={{
            background: `conic-gradient(#22c55e ${matchedPercent}%, #f87171 0)`
          }}
        />
        <div>
          <p className="text-sm text-slate-500">Matched vs Missing</p>
          <p className="text-lg font-semibold text-slate-900">
            {matchedCount} matched / {missingCount} missing
          </p>
        </div>
      </div>
    </div>
  );
}