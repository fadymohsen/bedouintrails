import { NextResponse, after } from "next/server";
import { contactSchema } from "@/lib/validators/contact";
import { sendContactEmail, sendContactConfirmationEmail } from "@/lib/mail";
import { allowRequest } from "@/lib/rate-limit";

export async function POST(request: Request) {
  // Each request can email an arbitrary address (the confirmation), so keep bursts down.
  if (!allowRequest(request, "contact", 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  // Honeypot filled in => a bot. Pretend it worked, send nothing.
  if (parsed.data.website) return NextResponse.json({ success: true });

  // The message exists only in this email, so if it can't be delivered the
  // visitor must be told (and can use WhatsApp/email instead).
  try {
    await sendContactEmail(parsed.data);
  } catch (err) {
    console.error("[contact] admin email failed:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ error: "Could not send message" }, { status: 502 });
  }

  // Confirmation to the visitor is a courtesy: sent after the response, never blocks or fails the form.
  after(() => sendContactConfirmationEmail(parsed.data, parsed.data.locale));

  return NextResponse.json({ success: true });
}
