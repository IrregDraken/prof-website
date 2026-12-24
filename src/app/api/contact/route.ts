import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character] ?? character);
}

function withinRateLimit(ip: string) {
  const now = Date.now();
  const recent = (recentSubmissions.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) return false;
  recent.push(now);
  recentSubmissions.set(ip, recent);
  return true;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!withinRateLimit(ip)) {
    return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 });
  }

  try {
    const body = await request.json() as Record<string, unknown>;
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim().replace(/[\r\n]+/g, " ") : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        phone.length > 40 || !subject || subject.length > 160 || !message || message.length > 5000) {
      return NextResponse.json({ error: "Check the required fields and try again." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !recipient || !sender) {
      return NextResponse.json({ error: "The contact service is not configured yet." }, { status: 503 });
    }

    const html = [
      "<h2>New website enquiry</h2>",
      "<p><strong>Name:</strong> " + escapeHtml(name) + "</p>",
      "<p><strong>Email:</strong> " + escapeHtml(email) + "</p>",
      phone ? "<p><strong>Phone:</strong> " + escapeHtml(phone) + "</p>" : "",
      "<p><strong>Subject:</strong> " + escapeHtml(subject) + "</p>",
      "<p><strong>Message:</strong></p><p>" + escapeHtml(message).replace(/\n/g, "<br>") + "</p>"
    ].join("");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: "Website enquiry: " + subject,
        html
      }),
      cache: "no-store"
    });

    if (!response.ok) {
      console.error("Resend contact delivery failed", response.status, await response.text());
      return NextResponse.json({ error: "Your message could not be delivered. Please use the published email address." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form submission failed", error);
    return NextResponse.json({ error: "Unable to process the enquiry right now." }, { status: 500 });
  }
}
