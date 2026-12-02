import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Link } from "wouter";
import { getAnalyticsConsent, initAnalytics, revokeAnalytics, trackPageView } from "@/lib/analytics";

const CONSENT_KEY = "w3c-analytics-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const consent = getAnalyticsConsent();
    setAccepted(consent === "accepted");
    setVisible(consent === null);
    const openSettings = () => setVisible(true);
    window.addEventListener("w3c-open-cookie-settings", openSettings);
    return () => window.removeEventListener("w3c-open-cookie-settings", openSettings);
  }, []);

  const choose = (choice: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // If storage is unavailable, the visitor's choice still applies for this page.
    }
    setVisible(false);
    setAccepted(choice === "accepted");
    if (choice === "accepted") {
      initAnalytics();
      trackPageView(window.location.pathname);
    } else {
      revokeAnalytics();
    }
  };

  return (
    <>
      {accepted && <><Analytics /><SpeedInsights /></>}
      {visible && <section
      role="region"
      aria-label="Cookie and analytics preferences"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-zinc-950 p-5 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <h2 className="text-base font-bold text-white">Your privacy choices</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            We use essential site functions and may use optional analytics tools, Google Analytics and Microsoft Clarity, to understand site visits and interactions. Optional analytics will only run if you accept. You can change your choice later in Cookie settings.
          </p>
          <Link href="/privacy" className="mt-2 inline-block text-sm text-purple-300 underline underline-offset-4 hover:text-white">
            Read our Privacy Policy
          </Link>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:min-w-[150px]">
          <button type="button" onClick={() => choose("accepted")} className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Accept analytics
          </button>
          <button type="button" onClick={() => choose("declined")} className="rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Decline analytics
          </button>
        </div>
      </div>
    </section>}
    </>
  );
}
