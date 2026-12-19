import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

// name@domain.tld: an address without a dot after the @ (for example "name@gmailcom") is refused by the mail service as the reply address.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Form text is put into the mail's HTML: characters with a meaning in HTML are shown as typed.
const esc = (v: unknown) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const [name, email, mobile, title, inquiry] = ["name", "email", "mobile", "title", "inquiry"].map((k) => String(body?.[k] ?? "").trim());

  if (!name || !email || !mobile || !title || !inquiry) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Please enter a valid e-mail address." }, { status: 400 });
  }

  // Without the key "new Resend()" throws, and the form only showed "Sending failed" with nothing in the answer (2026-12-19).
  // The key is set in Vercel → Settings → Environment Variables (Production); a new value needs a new deployment.
  if (!process.env.RESEND_API_KEY) {
    console.error("contact form: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Sending failed. Please try again.", code: "missing_api_key" }, { status: 500 });
  }
  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: "DK Consultants Contact <onboarding@resend.dev>",
    to: ["dkc_info@dk-consultant.com"],
    replyTo: email,
    subject: `[문의] ${title.replace(/\s+/g, " ")}`,
    html: `
      <table style="font-family: Arial, sans-serif; font-size: 14px; color: #333; width: 100%; max-width: 600px;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>이름</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${esc(name)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>이메일</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${esc(email)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>연락처</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${esc(mobile)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>제목</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${esc(title)}</td></tr>
        <tr><td style="padding: 8px 0;" valign="top"><strong>내용</strong></td><td style="padding: 8px 0; line-height: 1.7;">${esc(inquiry).replace(/\n/g, "<br>")}</td></tr>
      </table>
    `,
  });

  if (error) {
    // The reason goes to the server log (Vercel → Logs) and, as a short code only, to the page.
    console.error("contact form: mail not sent:", error);
    return NextResponse.json({ error: "Sending failed. Please try again.", code: error.name }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
