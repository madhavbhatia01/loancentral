"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export const COOKIE_CONSENT_STORAGE_KEY = "lc_cookie_consent_v2";
export const COOKIE_CONSENT_CHANGE_EVENT = "lc-cookie-consent-change";
export const COOKIE_CONSENT_SETTINGS_EVENT = "lc-cookie-consent-settings";

export type CookieConsentChoice = "accepted" | "rejected";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const openSettings = () => setVisible(true);

    try {
      if (!localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    window.addEventListener(COOKIE_CONSENT_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(COOKIE_CONSENT_SETTINGS_EVENT, openSettings);
  }, []);

  const choose = (choice: CookieConsentChoice) => {
    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, choice);
    } catch {}
    window.dispatchEvent(new CustomEvent<CookieConsentChoice>(COOKIE_CONSENT_CHANGE_EVENT, { detail: choice }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      aria-describedby="cookie-consent-description"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-lg z-50 rounded-2xl border border-slate-200 bg-slate-900 text-white p-4 shadow-xl flex flex-col items-start gap-3"
    >
      <p id="cookie-consent-description" className="text-xs text-slate-200 leading-relaxed">
        Optional analytics helps us understand how visitors use LoanCentral. It starts only after you accept. You can change your choice anytime using Cookie settings. See our{" "}
        <Link href="/privacy" className="underline text-teal-300 hover:text-teal-200">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold whitespace-nowrap transition-colors"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="px-4 py-2 rounded-xl border border-slate-500 hover:bg-slate-800 text-white text-xs font-bold whitespace-nowrap transition-colors"
        >
          Reject optional
        </button>
      </div>
    </div>
  );
}
