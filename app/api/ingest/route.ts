import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/**
 * POST /api/ingest
 *
 * Optional Vercel-gated alternative to having the WPF client hit Supabase
 * directly. Authenticates with the shared TLA_INGEST_KEY header and forwards
 * the payload to the upsert_activity RPC using the service role key.
 *
 * The WPF client can switch between this and direct Supabase by changing
 * AppConfig.CloudApiUrl:
 *
 *   - https://jdfzpnreoitpdhttielk.supabase.co       → direct (default)
 *   - https://<project>.vercel.app/api               → through this gate
 */
export async function POST(req: NextRequest) {
  const expected = process.env.TLA_INGEST_KEY;
  const provided = req.headers.get("x-tla-key");
  if (!expected || provided !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const required = ["p_machine_name", "p_windows_user"];
  for (const k of required) {
    if (!payload[k]) {
      return NextResponse.json({ error: `Missing field: ${k}` }, { status: 400 });
    }
  }

  const sb = supabaseAdmin();
  const { error } = await sb.rpc("upsert_activity", payload);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
