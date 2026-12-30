import { email } from "../../data";
export async function POST(request) {
  const data = await request.json().catch(() => null);
  const reply = (status) => Response.json({ ok: status === 202 }, { status });
  const limits = { name: 100, email: 254, subject: 150, message: 5000 };
  if (
    !data ||
    data.website ||
    Object.entries(limits).some(
      ([key, max]) =>
        typeof data[key] !== "string" ||
        !data[key].trim() ||
        data[key].length > max,
    ) ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) ||
    /[\r\n]/.test(data.subject)
  )
    return reply(400);
  const { RESEND_API_KEY, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) return reply(503);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [email],
        reply_to: data.email,
        subject: "Portfolio · " + data.subject,
        text: [data.name, data.email, data.message].join("\n\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });
    return reply(result.ok && (await result.json()).id ? 202 : 502);
  } catch {
    return reply(502);
  }
}
