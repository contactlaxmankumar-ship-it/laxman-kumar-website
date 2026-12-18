import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSiteSettings } from "@/lib/site-data";

const CONSENT_KEY = "laxman-analytics-consent";

type Consent = "accepted" | "rejected" | null;

function loadAnalytics(measurementId: string) {
  if (!measurementId || document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset.gaId = measurementId;
  document.head.appendChild(script);
  const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function (...args: unknown[]) { w.dataLayer?.push(args); };
  w.gtag("js", new Date());
  w.gtag("config", measurementId, { anonymize_ip: true });
}

export function AnalyticsConsent() {
  const { data: settings } = useSiteSettings();
  const measurementId = settings?.general?.ga_measurement_id?.trim() || "";
  const [consent, setConsent] = useState<Consent>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "rejected") setConsent(saved);
  }, []);

  useEffect(() => {
    if (consent === "accepted" && measurementId) loadAnalytics(measurementId);
  }, [consent, measurementId]);

  const choose = (value: Exclude<Consent, null>) => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  if (consent !== null || !measurementId) return null;

  return (
    <aside className="fixed bottom-5 left-5 right-5 z-[60] mx-auto max-w-3xl rounded-sm border border-primary/35 bg-card/95 p-5 shadow-2xl backdrop-blur-xl" aria-label="Cookie preferences">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="font-serif text-xl text-foreground">Your privacy matters.</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Allow optional Google Analytics to help understand website traffic. Essential site functionality works either way. Read our <Link to="/cookie-policy" className="text-primary underline underline-offset-4">Cookie Policy</Link>.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" onClick={() => choose("rejected")} className="rounded-sm border border-border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-foreground hover:border-primary">Reject</button>
          <button type="button" onClick={() => choose("accepted")} className="rounded-sm bg-primary px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground hover:bg-gold-light">Accept analytics</button>
        </div>
      </div>
    </aside>
  );
}
