import { supabase } from "@/lib/supabase";
import type { LiveUser } from "@/lib/types";
import LiveDashboard from "@/components/LiveDashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getLiveUsers(): Promise<LiveUser[]> {
  const { data, error } = await supabase
    .from("v_live_users")
    .select("*")
    .order("last_update", { ascending: false });

  if (error) {
    console.error("Failed to load live users:", error.message);
    return [];
  }
  return (data ?? []) as LiveUser[];
}

export default async function HomePage() {
  const users = await getLiveUsers();
  return <LiveDashboard initialUsers={users} />;
}
