"use client";

import { useEffect } from "react";
import {
  COOKIE_CONSENT_ACCEPTED_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from "@/components/CookieConsent";

const GTM_ID = "GTM-5W6NWSGH";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export default function GoogleTagManager() {
  useEffect(() => {
    let initialized = false;

    const initialize = () => {
      if (initialized || document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) {
        return;
      }

      initialized = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const script = document.createElement("script");
      script.async = true;
      script.dataset.gtmId = GTM_ID;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };

    try {
      if (localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === "accepted") {
        initialize();
      }
    } catch {
      // Wait for an explicit consent action if storage is unavailable.
    }

    window.addEventListener(COOKIE_CONSENT_ACCEPTED_EVENT, initialize);
    return () => window.removeEventListener(COOKIE_CONSENT_ACCEPTED_EVENT, initialize);
  }, []);

  return null;
}
