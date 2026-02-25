import type { SkillItem } from "@/types";

interface KeywordListProps {
  title: string;
  subtitle: string;
  items: SkillItem[];
  color: "green" | "red";
}

export default function KeywordList({ title, subtitle, items, color }: KeywordListProps) {
  const colorClasses =
    color === "green"
      ? "bg-green-50 border-green-200 text-green-700"
      : "bg-red-50 border-red-200 text-red-700";

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600 mb-4">{subtitle}</p>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500">No skills to display yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {items.map((skill) => (
            <span
              key={skill.skill}
              className={`px-3 py-1 rounded-full border text-sm ${colorClasses}`}
            >
              {skill.skill} • {skill.weight}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}