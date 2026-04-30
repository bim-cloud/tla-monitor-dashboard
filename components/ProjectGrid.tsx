"use client";

import { useMemo } from "react";
import type { LiveUser } from "@/lib/types";
import { normalizeOpenProjects } from "@/lib/types";
import { Briefcase } from "lucide-react";

interface ProjectAgg {
  name: string;
  users: { name: string; revitVersion: string }[];
}

export default function ProjectGrid({ users }: { users: LiveUser[] }) {
  const projects = useMemo<ProjectAgg[]>(() => {
    const map = new Map<string, ProjectAgg>();
    for (const u of users) {
      if (!u.is_online) continue;

      const normalized = normalizeOpenProjects(u.open_projects);
      const list = normalized.length > 0
        ? normalized
        : u.current_project
          ? [{ projectName: u.current_project, revitVersion: u.revit_version ?? "" }]
          : [];

      for (const p of list) {
        if (!p.projectName) continue;
        const existing = map.get(p.projectName) ?? {
          name: p.projectName,
          users: []
        };
        existing.users.push({
          name: u.display_name || u.windows_user,
          revitVersion: p.revitVersion
        });
        map.set(p.projectName, existing);
      }
    }
    return [...map.values()].sort((a, b) => b.users.length - a.users.length);
  }, [users]);

  if (projects.length === 0) {
    return (
      <div className="rounded-lg bg-white border border-slate-200 p-6 text-sm text-muted">
        No projects currently open across the team.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map(p => (
        <div
          key={p.name}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-navy truncate" title={p.name}>
                {p.name}
              </h3>
              <p className="text-xs text-muted">
                {p.users.length} {p.users.length === 1 ? "user" : "users"} working
              </p>
            </div>
          </div>
          <ul className="mt-3 space-y-1">
            {p.users.map((u, i) => (
              <li key={i} className="flex items-center justify-between text-sm">
                <span className="text-navy truncate">{u.name}</span>
                {u.revitVersion && (
                  <span className="text-xs text-muted ml-2 shrink-0">
                    Revit {u.revitVersion}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
