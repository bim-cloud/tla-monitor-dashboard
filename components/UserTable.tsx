"use client";

import type { LiveUser } from "@/lib/types";
import { normalizeOpenProjects } from "@/lib/types";

function StatusBadge({ user }: { user: LiveUser }) {
  if (!user.is_online) {
    return <span className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-500">Offline</span>;
  }
  if (user.is_in_meeting) {
    return <span className="px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-700">In Meeting</span>;
  }
  if (user.activity_state === "idle" || user.idle_seconds > 300) {
    return <span className="px-2 py-0.5 rounded text-xs bg-amber-100 text-amber-700">Idle</span>;
  }
  if (user.revit_session_count > 0) {
    return <span className="px-2 py-0.5 rounded text-xs bg-green-100 text-green-700">In Revit</span>;
  }
  return <span className="px-2 py-0.5 rounded text-xs bg-blue-100 text-blue-700">Online</span>;
}

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function UserTable({ users }: { users: LiveUser[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Current Project</th>
              <th className="px-4 py-3">Revit</th>
              <th className="px-4 py-3 text-right">Today</th>
              <th className="px-4 py-3">Last Seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => {
              const openProjects = normalizeOpenProjects(u.open_projects);
              return (
                <tr key={`${u.machine_name}|${u.windows_user}`} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-navy">{u.display_name || u.windows_user}</div>
                    <div className="text-xs text-muted">
                      {u.autodesk_email || "—"} · {u.machine_name}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge user={u} />
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    {openProjects.length > 0 ? (
                      <div className="space-y-0.5">
                        {openProjects.slice(0, 2).map((p, i) => (
                          <div key={i} className="truncate" title={p.projectName}>
                            {p.projectName}
                          </div>
                        ))}
                        {openProjects.length > 2 && (
                          <div className="text-xs text-muted">
                            +{openProjects.length - 2} more
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted">{u.current_project || "—"}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {u.revit_version || "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="font-medium text-navy">
                      {(u.today_total_hours || 0).toFixed(1)}h
                    </div>
                    {u.today_overtime_hours > 0 && (
                      <div className="text-xs text-amber-600">
                        +{u.today_overtime_hours.toFixed(1)}h OT
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {timeAgo(u.last_update)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
