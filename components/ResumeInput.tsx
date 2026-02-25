interface ResumeInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ResumeInput({ value, onChange }: ResumeInputProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-2">Resume Text</h2>
      <p className="text-sm text-slate-600 mb-4">
        Paste the full resume content below to analyze skill alignment.
      </p>
      <textarea
        className="w-full min-h-[200px] border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Paste resume text here..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}