import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const start = Date.now();
  // Light Supabase ping — counting one row is enough to verify connectivity.
  const { error } = await supabase
    .from("activity_sessions")
    .select("machine_name", { count: "exact", head: true });

  return NextResponse.json({
    status: error ? "degraded" : "ok",
    version: "5.0.0",
    server: "vercel",
    backend: "supabase",
    project: "jdfzpnreoitpdhttielk",
    latencyMs: Date.now() - start,
    error: error?.message ?? null,
    timestamp: new Date().toISOString()
  });
}
