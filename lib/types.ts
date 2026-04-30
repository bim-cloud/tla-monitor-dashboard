export interface OpenProject {
  projectName: string;
  revitVersion: string;
}

export interface LiveUser {
  machine_name: string;
  windows_user: string;
  display_name: string;
  autodesk_email: string | null;
  is_logged_in: boolean;
  is_online: boolean;
  activity_state: string;
  idle_seconds: number;
  revit_session_count: number;
  current_project: string | null;
  revit_version: string | null;
  open_projects: OpenProject[] | string | null;  // ← was just OpenProject[]
  is_in_meeting: boolean;
  meeting_app: string | null;
  client_version: string | null;
  last_update: string;
  today_revit_hours: number;
  today_meeting_hours: number;
  today_idle_hours: number;
  today_total_hours: number;
  today_overtime_hours: number;
}

// Helper — always returns a real array
export function normalizeOpenProjects(raw: LiveUser["open_projects"]): OpenProject[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}
