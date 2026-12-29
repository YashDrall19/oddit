import { contactSchema } from "@/lib/contact";
import { brand } from "@/data/branding";
import { services } from "@/data/services";
const buckets = new Map<string, { count: number; until: number }>();
function limited(key: string, limit: number) {
  const now = Date.now();
  for (const [k, v] of buckets) if (v.until <= now) buckets.delete(k);
  const entry = buckets.get(key) ?? { count: 0, until: now + 600000 };
  buckets.set(key, entry);
  return ++entry.count > limit;
}
const fail = (status: number) => Response.json({ ok: false }, { status });
const maxBytes = 32 * 1024;
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== (brand.domain || new URL(req.url).origin))
    return fail(403);
  if (req.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (
    req.headers.get("content-type")?.split(";")[0].trim() !== "application/json"
  )
    return fail(415);
  if (Number(req.headers.get("content-length")) > maxBytes) return fail(413);
  const ipHeader = process.env.CONTACT_TRUSTED_IP_HEADER;
  const ip = ipHeader && req.headers.get(ipHeader)?.split(",")[0].trim();
  if (limited("global", 120) || (ip && limited("ip:" + ip, 8)))
    return fail(429);
  let body: unknown;
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail(400);
    const decoder = new TextDecoder();
    let bytes = 0,
      raw = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > maxBytes) {
        await reader.cancel();
        return fail(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(raw + decoder.decode());
  } catch {
    return fail(400);
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(422);
  const { name, email, phone, service, description, budget, message } =
    parsed.data;
  const label =
    services.find((s) => s.slug === service)?.title ??
    "Help choosing a service";
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!webhook && !(key && from)) return fail(503);
  if (limited("email:" + email.toLowerCase(), 4)) return fail(429);
  const token = webhook ? process.env.CONTACT_WEBHOOK_TOKEN : key;
  const payload = webhook
    ? { name, email, phone, service, description, budget, message }
    : {
        from,
        to: [process.env.CONTACT_TO || brand.email],
        reply_to: email,
        subject: brand.name + " project enquiry • " + label,
        text: [
          "Name: " + name,
          "Email: " + email,
          "Phone: " + phone,
          "Service: " + label,
          "Budget: " + (budget || "Unspecified"),
          "Project:",
          description,
          "Additional message:",
          message || "—",
        ].join("\n"),
      };
  try {
    if (webhook && new URL(webhook).protocol !== "https:") return fail(503);
    const response = await fetch(webhook || "https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return fail(502);
    const result = await response.json();
    if (
      webhook ? result.ok !== true : typeof result.id !== "string" || !result.id
    )
      return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
