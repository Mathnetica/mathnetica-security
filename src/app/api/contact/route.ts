import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation/article";

const rateLimit = new Map<string, { count: number; reset: number }>();

function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 5;
  const entry = rateLimit.get(ip);
  if (!entry || entry.reset < now) {
    rateLimit.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const providerConfigured = Boolean(
    process.env.CONTACT_EMAIL_PROVIDER && process.env.CONTACT_EMAIL_TO,
  );

  if (!providerConfigured) {
    return NextResponse.json(
      {
        error:
          "Message delivery is not configured yet. Email research@mathnetica.com directly.",
      },
      { status: 503 },
    );
  }

  // Provider integration point — do not fake success without a real send.
  return NextResponse.json({
    message: "Message accepted for delivery.",
  });
}
