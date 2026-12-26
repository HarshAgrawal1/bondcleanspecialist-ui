import { NextResponse } from "next/server";
import { quoteSchema, quoteStep1Schema } from "@/lib/quote-schema";
import { rateLimit, verifyTurnstile } from "@/lib/rate-limit";
import {
  completeQuoteLead,
  isDbConfigured,
  saveQuoteLead,
  saveStep1QuoteLead,
  updateStep1QuoteLead,
} from "@/lib/db";
import { isSmtpConfigured, sendQuoteNotification } from "@/lib/mail";
import { PHONE } from "@/lib/data";
import type { QuoteInput } from "@/lib/quote-schema";

const isProd = process.env.NODE_ENV === "production";

function newReference() {
  return `BCS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const rl = rateLimit(`quote:${ip}`);
  if (!rl.ok) {
    return NextResponse.json(
      { error: `Too many requests. Please wait a few minutes or call ${PHONE}.` },
      { status: 429, headers: { "Retry-After": String(Math.ceil(rl.retryAfterMs / 1000)) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;

  // Honeypot: bots fill the hidden "website" field. Pretend success, drop it.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return NextResponse.json({ success: true, reference: newReference() });
  }

  const existingRef = typeof raw.reference === "string" ? raw.reference.trim() : "";
  const isStep1 = raw.stage === "step1";

  if (isStep1) {
    return handleStep1(raw, body, ip, existingRef);
  }

  return handleComplete(raw, body, ip, existingRef);
}

async function requireTurnstile(raw: Record<string, unknown>, ip: string) {
  const ts = await verifyTurnstile(
    typeof raw.turnstileToken === "string" ? raw.turnstileToken : undefined,
    ip
  );
  if (!ts.ok) {
    return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 403 });
  }
  return null;
}

async function handleStep1(
  raw: Record<string, unknown>,
  body: unknown,
  ip: string,
  existingRef: string
) {
  const parsed = quoteStep1Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please complete your name, email, phone and location before continuing.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // Step 1 is database-only. Email is sent only when the full form is submitted.
  if (isProd && !isDbConfigured()) {
    console.error("[quote] production missing DB_* env");
    return NextResponse.json(
      { error: `Quote service is temporarily unavailable. Please call ${PHONE}.` },
      { status: 503 }
    );
  }

  const data = parsed.data;

  if (existingRef && isDbConfigured()) {
    try {
      const updated = await updateStep1QuoteLead(existingRef, data);
      if (updated) return NextResponse.json({ success: true, reference: existingRef });
    } catch (err) {
      console.error("[quote] step-1 update failed", existingRef, err);
      return NextResponse.json(
        { error: `We could not save your request. Please call ${PHONE} or try again.` },
        { status: 500 }
      );
    }
  }

  const blocked = await requireTurnstile(raw, ip);
  if (blocked) return blocked;

  const reference = newReference();

  if (isDbConfigured()) {
    try {
      await saveStep1QuoteLead(reference, data, ip);
    } catch (err) {
      console.error("[quote] step-1 database save failed", reference, err);
      return NextResponse.json(
        { error: `We could not save your request. Please call ${PHONE} or try again.` },
        { status: 500 }
      );
    }
  } else {
    console.warn("[quote] DB_* env not set — step-1 lead not persisted", reference);
  }

  return NextResponse.json({ success: true, reference });
}

async function handleComplete(
  raw: Record<string, unknown>,
  body: unknown,
  ip: string,
  existingRef: string
) {
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please complete the required details so we can quote.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // Production must persist + email. Local/dev can run without env for UI testing.
  if (isProd && (!isDbConfigured() || !isSmtpConfigured())) {
    console.error("[quote] production missing DB_* and/or SMTP_* env");
    return NextResponse.json(
      { error: `Quote service is temporarily unavailable. Please call ${PHONE}.` },
      { status: 503 }
    );
  }

  const data = parsed.data;

  if (existingRef && isDbConfigured()) {
    try {
      const updated = await completeQuoteLead(existingRef, data, ip);
      if (updated) {
        return finishComplete(existingRef, data);
      }
    } catch (err) {
      console.error("[quote] complete update failed", existingRef, err);
      return NextResponse.json(
        { error: `We could not save your request. Please call ${PHONE} or try again.` },
        { status: 500 }
      );
    }
  }

  const blocked = await requireTurnstile(raw, ip);
  if (blocked) return blocked;

  const reference = newReference();

  if (isDbConfigured()) {
    try {
      await saveQuoteLead(reference, data, ip);
    } catch (err) {
      console.error("[quote] database save failed", reference, err);
      return NextResponse.json(
        { error: `We could not save your request. Please call ${PHONE} or try again.` },
        { status: 500 }
      );
    }
  } else {
    console.warn("[quote] DB_* env not set — lead not persisted", reference);
  }

  return finishComplete(reference, data);
}

async function finishComplete(reference: string, data: QuoteInput) {
  if (isSmtpConfigured()) {
    try {
      await sendQuoteNotification(reference, data);
    } catch (err) {
      console.error("[quote] email notification failed", reference, err);
      // Lead is already in DB when configured — still tell the customer it failed so they call.
      if (isProd) {
        return NextResponse.json(
          { error: `We saved your details but could not send the alert email. Please call ${PHONE}.` },
          { status: 500 }
        );
      }
    }
  } else {
    console.warn("[quote] SMTP_* env not set — no email sent", reference);
  }

  if (!isDbConfigured() && !isSmtpConfigured()) {
    console.log("[quote] new lead (no DB/SMTP)", reference, data.service, data.location);
  }

  return NextResponse.json({ success: true, reference });
}
