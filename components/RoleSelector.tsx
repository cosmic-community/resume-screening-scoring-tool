import type { JobRole } from "@/types";

interface RoleSelectorProps {
  jobRoles: JobRole[];
  selectedRoleId: string;
  onChange: (roleId: string) => void;
}

export default function RoleSelector({ jobRoles, selectedRoleId, onChange }: RoleSelectorProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-2">Select Job Role</h2>
      <p className="text-sm text-slate-600 mb-4">
        Choose the role that best matches the resume you want to score.
      </p>
      <select
        className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={selectedRoleId}
        onChange={(event) => onChange(event.target.value)}
      >
        {jobRoles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.metadata?.role_name || role.title}
          </option>
        ))}
      </select>
    </div>
  );
}