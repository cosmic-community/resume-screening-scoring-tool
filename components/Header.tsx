export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-2">
        <p className="text-sm uppercase tracking-widest text-blue-600 font-semibold">
          Resume Scoring Platform
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          Resume Screening & Scoring Tool
        </h1>
        <p className="text-slate-600 max-w-2xl">
          Paste a resume, select a job role, and receive an instant skill relevance score
          with actionable improvement insights.
        </p>
      </div>
    </header>
  );
}