import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, supabaseConfigured, upsertSubscriber } from "@/lib/subscribers";
import { clarityCall, INTEREST } from "@/lib/booking";

export const runtime = "nodejs";

// Simple in-memory rate limit (per warm instance). Good enough to blunt abuse.
const submissions = new Map<string, number>();

const ALLOWED_SOURCES = new Set([
  "sitecheck",
  "footer",
  "teardown",
  "home",
  "book",
  "planner",
  "workbook",
  "unknown",
]);

// The book is delivered by email so the link never reaches the browser. Delivery is
// best-effort: a missing config or a Resend error is logged, and the signup still
// succeeds — the email is already on the list and can be resent by hand.
async function sendBook(email: string) {
  const bookUrl = process.env.BOOK_URL;
  const apiKey = process.env.RESEND_API_KEY;
  if (!bookUrl || !apiKey) {
    console.error(
      `[Subscribe] book not sent to ${email}: missing ${!bookUrl ? "BOOK_URL" : "RESEND_API_KEY"}`
    );
    return;
  }

  const callUrl = clarityCall(INTEREST.careerStrategy);
  const from = process.env.RESEND_FROM ?? "Jakwoun Reid <hello@jakwoun.me>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Your copy of the book",
        text: `Here's your copy: ${bookUrl}\n\nIf you want help applying it to your own path, book a free 15-minute Clarity Call: ${callUrl}\n\n— Jakwoun`,
        html: `<p>Here's your copy: <a href="${bookUrl}">download the book</a>.</p><p>If you want help applying it to your own path, <a href="${callUrl}">book a free 15-minute Clarity Call</a>.</p><p>— Jakwoun</p>`,
      }),
    });
    if (!res.ok) {
      console.error(`[Subscribe] Resend ${res.status}: ${await res.text()}`);
    }
  } catch (err) {
    console.error("[Subscribe] book send failed:", err);
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  const last = submissions.get(ip) ?? 0;
  if (now - last < 10_000) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  submissions.set(ip, now);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { email, source } = (body ?? {}) as { email?: string; source?: string };

  const normalized = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!normalized || normalized.length > 254 || !EMAIL_RE.test(normalized)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  const cleanSource =
    typeof source === "string" && ALLOWED_SOURCES.has(source) ? source : "unknown";

  if (!supabaseConfigured()) {
    // Don't hard-fail in environments without Supabase wired up yet.
    console.log(`[Subscribe] (no Supabase) ${normalized} via ${cleanSource}`);
  } else {
    try {
      await upsertSubscriber(normalized, cleanSource);
    } catch (err) {
      console.error("[Subscribe] upsert failed:", err);
      return NextResponse.json({ error: "Could not subscribe" }, { status: 500 });
    }
  }

  if (cleanSource === "book") {
    await sendBook(normalized);
  }

  return NextResponse.json({ ok: true });
}
