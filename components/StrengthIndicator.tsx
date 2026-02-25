import type { ScoreResult } from "@/types";

interface StrengthIndicatorProps {
  scoreResult: ScoreResult | null;
}

export default function StrengthIndicator({ scoreResult }: StrengthIndicatorProps) {
  return (
    <div className="bg-blue-600 text-white rounded-xl p-6 shadow-sm">
      <p className="text-sm uppercase tracking-wide text-blue-100">Strength Level</p>
      <h3 className="text-2xl font-semibold mt-2">
        {scoreResult ? scoreResult.strengthLabel : "Awaiting Score"}
      </h3>
      <p className="text-blue-100 mt-2">
        {scoreResult
          ? `Your resume scored ${scoreResult.score}%`
          : "Submit a resume to determine its strength."}
      </p>
    </div>
  );
}