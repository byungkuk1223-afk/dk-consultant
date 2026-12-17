"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/lib/i18n";
import { GOOGLE_TAG_ID, readConsent, saveConsent, startGoogleTag, subscribeConsent } from "@/lib/googleTag";

const F = "'Lato', 'Noto Sans KR', sans-serif";
const BTN: React.CSSProperties = { border: "1px solid #fff", padding: "11px 24px", fontSize: 13, fontWeight: 700, fontFamily: F, cursor: "pointer", background: "transparent", color: "#fff" };

/** Cookie notice at the bottom of the screen, until the visitor answers. Starts the Google tag after "Accept". */
export default function CookieConsent() {
  const { lnk, tr } = useI18n();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "denied" as const);
  useEffect(() => { if (consent === "granted") startGoogleTag(); }, [consent]);
  if (!GOOGLE_TAG_ID || consent !== null) return null;
  return (
    <section aria-label={tr("Cookie notice")} style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 900, background: "#0b2545", color: "#fff", borderTop: "1px solid rgba(255,255,255,.25)" }}>
      <div className="rstack" style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <p style={{ fontFamily: F, fontSize: 14, lineHeight: "22px", maxWidth: 760 }}>
          {tr("With your consent, we use Google cookies to count visits and see which of our advertisements lead to inquiries. The website works the same if you decline.")}{" "}
          <a href={lnk("/privacy")} style={{ color: "#fff", textDecoration: "underline" }}>{tr("Privacy Policy")}</a></p>
        <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
          <button type="button" style={BTN} onClick={() => saveConsent("denied")}>{tr("Decline")}</button>
          <button type="button" style={BTN} onClick={() => saveConsent("granted")}>{tr("Accept")}</button>
        </div>
      </div>
    </section>
  );
}

/** Footer link that shows the notice again, to change or withdraw the choice. */
export function CookieSettings() {
  const { tr } = useI18n();
  if (!GOOGLE_TAG_ID) return null;
  return <button type="button" className="ft-link" onClick={() => saveConsent(null)} style={{ background: "none", border: 0, padding: 0, fontSize: 12, cursor: "pointer" }}>{tr("Cookie settings")}</button>;
}
