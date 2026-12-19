import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

// The inquiry is sent through the Company's own mail service (Hiworks) with the account in SMTP_USER, to CONTACT_TO
// (default: the same account). Set in Vercel → Settings → Environment Variables (Production), then redeploy:
//   SMTP_USER  mail address of the sending account      SMTP_PASS  its password
//   SMTP_HOST  default smtps.hiworks.com                 SMTP_PORT  default 465 (SSL)
// The function runs in Seoul so that the mail service sees a login from Korea, not from overseas.
export const preferredRegion = "icn1";
export const maxDuration = 20;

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

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("contact form: SMTP_USER or SMTP_PASS is not set");
    return NextResponse.json({ error: "Sending failed. Please try again.", code: "mail_not_configured" }, { status: 500 });
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtps.hiworks.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });

  const error = await transport.sendMail({
    from: { name: "DK Consultants Website", address: SMTP_USER },
    to: process.env.CONTACT_TO || SMTP_USER,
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
  }).then(() => null, (e: Error & { code?: string }) => e);

  if (error) {
    // The reason goes to the server log (Vercel → Logs) and, as a short code only, to the page.
    console.error("contact form: mail not sent:", error.code, error.message);
    return NextResponse.json({ error: "Sending failed. Please try again.", code: error.code ?? "send_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
