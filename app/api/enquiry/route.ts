import { NextResponse } from "next/server";
import { CONTACT_METHODS, INTERESTS, type ContactMethod, type Interest } from "@/components/thop/enquiry";

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  const data = body as Record<string, unknown>;
  if (text(data.company, 200)) return NextResponse.json({ ok: false, code: "rejected" }, { status: 400 });

  const interest = text(data.interest, 40);
  const contact = text(data.contact, 20);
  const name = text(data.name, 120);
  const mobile = text(data.mobile, 32);
  const email = text(data.email, 160);
  const digits = mobile.replace(/\D/g, "");
  const valid =
    name.length >= 2 &&
    mobile.startsWith("+") &&
    digits.length >= 8 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    INTERESTS.includes(interest as Interest) &&
    CONTACT_METHODS.includes(contact as ContactMethod) &&
    data.consent === true;
  if (!valid) return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });

  const endpoint = process.env.ENQUIRY_ENDPOINT;
  if (!endpoint) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });

  const utm: Record<string, string> = {};
  if (data.utm && typeof data.utm === "object") {
    for (const [key, value] of Object.entries(data.utm)) {
      if (key.startsWith("utm_") && typeof value === "string") utm[key] = value.slice(0, 200);
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        mobile,
        email,
        interest,
        city: text(data.city, 80),
        contact,
        message: text(data.message, 2000),
        consent: true,
        utm,
      }),
    });
    if (!response.ok) return NextResponse.json({ ok: false, code: "upstream" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, code: "upstream" }, { status: 502 });
  }
}
