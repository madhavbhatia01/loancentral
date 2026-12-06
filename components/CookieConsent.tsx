"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "lc_cookie_consent_v1";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-50 rounded-2xl border border-slate-200 bg-slate-900 text-white p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center gap-3"
    >
      <p className="text-xs text-slate-200 leading-relaxed flex-1">
        We use essential cookies for analytics and site performance. See our{" "}
        <Link href="/privacy" className="underline text-teal-300 hover:text-teal-200">
          Privacy Policy
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={accept}
        className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold whitespace-nowrap transition-colors"
      >
        Accept
      </button>
    </div>
  );
}
