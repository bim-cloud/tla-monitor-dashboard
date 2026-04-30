"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { LiveUser } from "@/lib/types";
import { Activity, Users, Clock, Briefcase, RefreshCw } from "lucide-react";
import StatCard from "./StatCard";
import UserTable from "./UserTable";
import ProjectGrid from "./ProjectGrid";

const REFRESH_MS = 15_000;

export default function LiveDashboard({ initialUsers }: { initialUsers: LiveUser[] }) {
  const [users, setUsers] = useState<LiveUser[]>(initialUsers);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  async function refresh() {
    setRefreshing(true);
    const { data, error } = await supabase
      .from("v_live_users")
      .select("*")
      .order("last_update", { ascending: false });
    if (!error && data) {
      setUsers(data as LiveUser[]);
      setLastRefresh(new Date());
    }
    setRefreshing(false);
  }

  // Auto-refresh every 15s
  useEffect(() => {
    const id = setInterval(refresh, REFRESH_MS);
    return () => clearInterval(id);
  }, []);

  const stats = useMemo(() => {
    const online = users.filter(u => u.is_online).length;
    const inRevit = users.filter(u => u.is_online && u.revit_session_count > 0).length;
    const inMeeting = users.filter(u => u.is_online && u.is_in_meeting).length;
    const totalRevitHours = users.reduce((s, u) => s + (u.today_revit_hours || 0), 0);
    return { online, inRevit, inMeeting, totalRevitHours };
  }, [users]);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Tangent ID Monitor</h1>
          <p className="text-sm text-muted">
            Live workforce activity · auto-refreshes every 15s
          </p>
        </div>
        <button
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white text-sm hover:opacity-90 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </header>

      {/* Top row stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Users Online"
          value={stats.online}
          total={users.length}
          icon={<Users className="w-5 h-5" />}
          accent="text-green-600"
        />
        <StatCard
          label="Working in Revit"
          value={stats.inRevit}
          icon={<Briefcase className="w-5 h-5" />}
          accent="text-blue-600"
        />
        <StatCard
          label="In Meetings"
          value={stats.inMeeting}
          icon={<Activity className="w-5 h-5" />}
          accent="text-purple-600"
        />
        <StatCard
          label="Revit Hours Today"
          value={stats.totalRevitHours.toFixed(1)}
          icon={<Clock className="w-5 h-5" />}
          accent="text-amber-600"
        />
      </div>

      {/* Projects */}
      <section>
        <h2 className="text-lg font-semibold text-navy mb-3">Active Projects</h2>
        <ProjectGrid users={users} />
      </section>

      {/* Users table */}
      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-lg font-semibold text-navy">All Users</h2>
          <span className="text-xs text-muted">
            Last refresh: {lastRefresh.toLocaleTimeString()}
          </span>
        </div>
        <UserTable users={users} />
      </section>

      {users.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-muted">
          No client heartbeats received yet. Once the WPF client is configured
          with the Supabase URL and anon key, users will appear here within a
          few seconds.
        </div>
      )}
    </div>
  );
}
