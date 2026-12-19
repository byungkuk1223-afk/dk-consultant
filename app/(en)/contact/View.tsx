"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { IMG } from "@/data/images";
import PageHero from "@/components/PageHero";
import { useI18n } from "@/lib/i18n";

const F = "'Lato', 'Noto Sans KR', sans-serif";
const SERIF = "'Libre Baskerville', 'Noto Serif KR', Georgia, serif";
const NAVY = "#0b2545";
const TEAL = "#0e7c86";
const EYEBROW: React.CSSProperties = { fontSize: 11.5, letterSpacing: 2.4, color: TEAL, fontWeight: 700, fontFamily: F, marginBottom: 12 };
const H2: React.CSSProperties = { fontFamily: SERIF, fontSize: "clamp(24px, 2.6vw, 30px)", lineHeight: 1.3, fontWeight: 400, color: NAVY };
const LABEL: React.CSSProperties = { display: "block", fontFamily: F, fontSize: 13, fontWeight: 700, color: NAVY, marginBottom: 6 };
const BUTTON: React.CSSProperties = { background: NAVY, color: "#fff", border: "none", padding: "14px 32px", fontSize: 12.5, letterSpacing: 1.5, fontWeight: 700, fontFamily: F, cursor: "pointer" };

const MAP_QUERY = "10-7+Hwangsaeul-ro+258beon-gil,+Bundang-gu,+Seongnam-si,+Gyeonggi-do";
const DETAILS: { label: string; value: string; href?: string }[] = [
  { label: "ADDRESS", value: "#303, Gana Plaza, 10-7, Hwangsaeul-ro 258 beon-gil,\nBundang-gu, Seongnam-si, Gyeonggi-do 13595, Korea" },
  { label: "TEL", value: "+82 31 603 4845", href: "tel:+82316034845" },
  { label: "FAX", value: "+82 31 603 0079" },
  { label: "MAIL", value: "dkc_info@dk-consultant.com", href: "mailto:dkc_info@dk-consultant.com" },
];

const EMPTY = { name: "", email: "", mobile: "", title: "", inquiry: "" };
const FIELDS: { key: "name" | "email" | "mobile" | "title"; label: string; type: string; auto: string; wide?: boolean }[] = [
  { key: "name", label: "Name", type: "text", auto: "name" },
  { key: "mobile", label: "Mobile", type: "tel", auto: "tel" },
  { key: "email", label: "E-mail", type: "email", auto: "email", wide: true },
  { key: "title", label: "Title", type: "text", auto: "off", wide: true },
];

export default function ContactPage() {
  const { lang, lnk, tr } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.mobile || !form.title || !form.inquiry) {
      setErrorMsg("Please fill in all required fields."); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setErrorMsg("Please enter a valid e-mail address."); return;
    }
    if (!agreed) {
      setErrorMsg("Please agree to the collection and use of your personal information."); return;
    }
    setStatus("loading");
    setErrorMsg("");
    // A lost connection or an unreadable answer is shown as a failed sending, so the button never stays on "Sending...".
    const error = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(async (r) => (r.ok ? null : ((await r.json()).error as string)), () => "Sending failed. Please try again.")
      .catch(() => "Sending failed. Please try again.");
    if (error === null) {
      setStatus("success");
      // Google Analytics: one "generate_lead" event per sent inquiry. No form content is sent.
      (window as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { form_name: "contact", page_language: lang });
      setForm(EMPTY);
      setAgreed(false);
    } else {
      setErrorMsg(error || "Sending failed. Please try again.");
      setStatus("error");
    }
  }

  const star = <span aria-hidden="true" style={{ color: "#b42318", marginLeft: 3 }}>*</span>;

  return (
    <>
      <Header scrolled={scrolled} />
      <main>
        <PageHero title="Contact Us" subtitle="We look forward to your inquiry" bg={IMG.contact} />

        <section>
          <div className="rg" style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: 56, alignItems: "start" }}>
            <div>
              <p style={EYEBROW}>{tr("CONTACT")}</p>
              <h2 style={{ ...H2, marginBottom: 24 }}>{tr("Address & Number")}</h2>
              <dl style={{ fontFamily: F, borderTop: "1px solid #d5dce5" }}>
                {DETAILS.map((d) => (
                  <div key={d.label} style={{ padding: "16px 0", borderBottom: "1px solid #e3e8ef" }}>
                    <dt style={{ fontSize: 11, letterSpacing: 1.4, fontWeight: 700, color: "#6b7683", marginBottom: 4 }}>{tr(d.label)}</dt>
                    <dd style={{ fontSize: 15, lineHeight: "25px", color: "#3d4752", whiteSpace: "pre-line" }}>
                      {d.href ? <a href={d.href} style={{ color: "#416ab3", fontWeight: 700 }}>{tr(d.value)}</a> : tr(d.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div style={{ background: "#fff", border: "1px solid #e3e8ef", borderTop: `3px solid ${NAVY}`, padding: "clamp(22px, 3vw, 34px)" }}>
              {status === "success" ? (
                <div role="status">
                  <h2 style={{ ...H2, marginBottom: 10 }}>{tr("Thank you. Your inquiry has been received.")}</h2>
                  <p style={{ fontFamily: F, fontSize: 16, lineHeight: "28px", color: "#3d4752", marginBottom: 24 }}>{tr("We will reply as soon as possible.")}</p>
                  <button type="button" onClick={() => setStatus("idle")} style={BUTTON}>{tr("New inquiry")}</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 style={{ ...H2, marginBottom: 22 }}>{tr("Send us an inquiry")}</h2>
                  <div className="contact-fields">
                    {FIELDS.map((f) => (
                      <div key={f.key} className={f.wide ? "wide" : undefined}>
                        <label htmlFor={`c-${f.key}`} style={LABEL}>{tr(f.label)}{star}</label>
                        <input id={`c-${f.key}`} className="contact-input" type={f.type} autoComplete={f.auto} required value={form[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                      </div>
                    ))}
                    <div className="wide">
                      <label htmlFor="c-inquiry" style={LABEL}>{tr("Message")}{star}</label>
                      <textarea id="c-inquiry" className="contact-input" rows={6} required value={form.inquiry}
                        onChange={(e) => setForm({ ...form, inquiry: e.target.value })} style={{ resize: "vertical", lineHeight: 1.6 }} />
                    </div>
                  </div>

                  <div style={{ background: "#f6f8fb", padding: "16px 18px", margin: "20px 0 14px", fontFamily: F, fontSize: 13, lineHeight: "21px", color: "#55606d" }}>
                    <p><b>{tr("Purpose:")}</b> {tr("to receive and answer your inquiry.")}</p>
                    <p><b>{tr("Items:")}</b> {tr("name, e-mail, mobile number, inquiry title and content.")}</p>
                    <p><b>{tr("Retention:")}</b> {tr("five years from receipt, then destroyed.")}</p>
                    <p><b>{tr("Overseas processing:")}</b> {tr("the form is delivered through Vercel Inc. and Resend (United States).")}</p>
                    <p style={{ marginTop: 6 }}>{tr("You may refuse consent; in that case, please contact us by e-mail or telephone instead of this form.")}</p>
                    <p>{tr("Full details:")}{" "}<a href={lnk("/privacy")} style={{ color: "#416ab3", textDecoration: "underline" }}>{tr("Privacy Policy")}</a></p>
                  </div>

                  <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: F, fontSize: 14, lineHeight: "22px", color: "#3d4752", cursor: "pointer" }}>
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ width: 16, height: 16, marginTop: 3, flexShrink: 0, accentColor: NAVY }} />
                    <span>{tr("I agree to the collection and use of my personal information as described above.")}</span>
                  </label>

                  {errorMsg && <p role="alert" style={{ fontFamily: F, fontSize: 14, color: "#b42318", marginTop: 14 }}>{tr(errorMsg)}</p>}

                  <button type="submit" disabled={status === "loading"} style={{ ...BUTTON, marginTop: 22, ...(status === "loading" ? { opacity: 0.6, cursor: "not-allowed" } : {}) }}>
                    {status === "loading" ? tr("Sending...") : tr("Send inquiry")}</button>
                </form>
              )}
            </div>
          </div>
        </section>

        <section style={{ background: "#f6f8fb" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px 64px" }}>
            <p style={EYEBROW}>{tr("LOCATION")}</p>
            <iframe title={tr("Map of the DKC office")} src={`https://maps.google.com/maps?q=${MAP_QUERY}&output=embed&z=15&hl=${lang}`}
              style={{ display: "block", width: "100%", height: 400, border: "1px solid #e3e8ef" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
