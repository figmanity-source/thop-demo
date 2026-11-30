import { NextResponse } from "next/server";
import { parseWaitlistFields } from "@/app/waitlist/fields";

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const fields = parseWaitlistFields(payload);
  const key = request.headers.get("idempotency-key");
  if (!fields || !key || !/^[\da-f-]{36}$/i.test(key)) {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }
  const endpoint = process.env.WAITLIST_ENDPOINT;
  if (!endpoint) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "idempotency-key": key },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(10_000),
      redirect: "error",
    });
    if (upstream.ok) return NextResponse.json({ ok: true });
  } catch {
    // Keep upstream details and submitted fields out of the public response.
  }
  return NextResponse.json({ ok: false, code: "upstream" }, { status: 502 });
}
