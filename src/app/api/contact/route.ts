import { schema } from "@/lib/contact";
import { profile } from "@/data/portfolio";
let windowStart = 0,
  count = 0;
export async function POST(req: Request) {
  const fail = (status: number) => new Response(null, { status });
  if (
    req.headers.get("origin") !== new URL(req.url).origin ||
    req.headers.get("content-type") !== "application/json"
  )
    return fail(403);
  if (
    !(Number(req.headers.get("content-length")) <= 20000) ||
    !req.headers.has("content-length")
  )
    return fail(413);
  const data = schema.safeParse(await req.json().catch(() => null));
  if (!data.success) return fail(400);
  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env;
  if (!key || !from) return fail(503);
  if (Date.now() - windowStart > 60000) {
    windowStart = Date.now();
    count = 0;
  }
  if (++count > 5) return fail(429);
  const { email, name, subject, message } = data.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: email,
        subject: "Portfolio · " + subject,
        text: name + " <" + email + ">\n" + message,
      }),
      signal: AbortSignal.timeout(9000),
    });
    return fail(response.ok ? 202 : 502);
  } catch {
    return fail(502);
  }
}
