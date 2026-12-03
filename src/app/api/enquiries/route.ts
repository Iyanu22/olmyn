import { siteConfig } from "../../../data/site";
import { cleanValues, composeEnquiry, isEnquiryKind, validateEnquiry } from "../../../lib/enquiries";

const MAX_BODY = 20_000;

/**
 * Emails an enquiry to Olmyn through Brevo. Needs BREVO_API_KEY and
 * ENQUIRY_FROM_EMAIL (see README). Without them it answers 503, and the form
 * asks the visitor to send the enquiry by email instead.
 */
export async function POST(request: Request) {
  // Browsers can't send JSON to us from another site without permission, so this also blocks cross-site posts.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "invalid" }, { status: 415 });

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return Response.json({ error: "invalid" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // "website" is hidden from people, so only bots fill it in.
  if (!body || typeof body !== "object" || !isEnquiryKind(body.kind) || !body.values || typeof body.values !== "object" || body.website) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const values = cleanValues(body.kind, body.values as Record<string, unknown>);
  const errors = validateEnquiry(body.kind, values);
  if (Object.keys(errors).length > 0) return Response.json({ error: "invalid", errors }, { status: 422 });

  const { BREVO_API_KEY, ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL } = process.env;
  if (!BREVO_API_KEY || !ENQUIRY_FROM_EMAIL) return Response.json({ error: "not_configured" }, { status: 503 });

  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "unknown";
  const { subject, text } = composeEnquiry(body.kind, values, page);

  try {
    const sent = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { name: `${siteConfig.name} website`, email: ENQUIRY_FROM_EMAIL },
        to: [{ email: ENQUIRY_TO_EMAIL || siteConfig.contactEmail }],
        ...(values.email && { replyTo: { email: values.email, name: values.name } }),
        subject,
        textContent: text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (sent.ok) return Response.json({ ok: true });
    console.error("Enquiry email refused by Brevo:", sent.status);
  } catch (error) {
    console.error("Enquiry email failed:", error instanceof Error ? error.name : "unknown");
  }
  return Response.json({ error: "not_sent" }, { status: 502 });
}
