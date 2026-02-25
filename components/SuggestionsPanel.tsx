interface SuggestionsPanelProps {
  suggestion?: string;
}

export default function SuggestionsPanel({ suggestion }: SuggestionsPanelProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Improvement Suggestions</h3>
      <p className="text-sm text-slate-600 mb-4">
        Target missing high-weight skills to improve your score.
      </p>
      <p className="text-slate-700">
        {suggestion || "Paste a resume to receive tailored improvement guidance."}
      </p>
    </div>
  );
}