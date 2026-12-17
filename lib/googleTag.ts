// Google tag (Google Analytics / Google Ads). Loaded only after the visitor accepts the cookie notice
// (components/CookieConsent.tsx). Without an ID there is no tag, no notice, and no "Cookie settings" link.
// If what is collected here changes, change section 9 of the privacy policy too (app/(en)/privacy/View.tsx).
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? ""; // "G-…" or "AW-…"
const INQUIRY_CONVERSION = process.env.NEXT_PUBLIC_GOOGLE_ADS_INQUIRY ?? ""; // "AW-…/label" of the inquiry conversion in Google Ads

export type Consent = "granted" | "denied" | null;
const KEY = "cookie-consent";
const CHANGED = "cookie-consent-change";

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch { return "denied"; } // storage blocked: do not measure, do not ask on every page
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(CHANGED, cb);
  return () => window.removeEventListener(CHANGED, cb);
}

/** Save the visitor's answer; null asks again. Withdrawing consent removes Google's cookies and unloads the tag. */
export function saveConsent(v: Consent) {
  try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch {}
  if (v === "denied") {
    const host = location.hostname.split(".");
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (!/^_(ga|gcl|gac)/.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; path=/`;
      for (let i = 0; i < host.length - 1; i++) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host.slice(i).join(".")}`;
    }
    if (window.gtag) { location.reload(); return; }
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function startGoogleTag() {
  if (!GOOGLE_TAG_ID || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  // Google's script reads the arguments object itself, so this cannot be a rest-parameter array.
  // eslint-disable-next-line prefer-rest-params
  const gtag: (...args: unknown[]) => void = function () { window.dataLayer!.push(arguments); };
  window.gtag = gtag;
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", GOOGLE_TAG_ID, { allow_ad_personalization_signals: false });
  const ads = INQUIRY_CONVERSION.split("/")[0];
  if (ads && ads !== GOOGLE_TAG_ID) gtag("config", ads, { allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
  document.head.appendChild(s);
}

/** An inquiry was sent. Nothing the visitor typed is passed on. */
export function trackInquiry() {
  window.gtag?.("event", "generate_lead");
  if (INQUIRY_CONVERSION) window.gtag?.("event", "conversion", { send_to: INQUIRY_CONVERSION });
}
