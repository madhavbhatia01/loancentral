"use client";

import { COOKIE_CONSENT_SETTINGS_EVENT } from "@/components/CookieConsent";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_CONSENT_SETTINGS_EVENT))}
      className="hover:text-blue-600"
    >
      Cookie settings
    </button>
  );
}
