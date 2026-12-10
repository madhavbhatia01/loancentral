"use client";

import { useEffect } from "react";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
  type CookieConsentChoice,
} from "@/components/CookieConsent";

const GTM_ID = "GTM-5W6NWSGH";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleTagManager() {
  useEffect(() => {
    let initialized = false;

    const ensureGtag = () => {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || ((...args: unknown[]) => {
        window.dataLayer!.push(args);
      });
    };

    const applyConsent = (analyticsStorage: "granted" | "denied") => {
      ensureGtag();
      window.gtag!("consent", "update", {
        analytics_storage: analyticsStorage,
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    };

    const initialize = () => {
      if (initialized) {
        applyConsent("granted");
        return;
      }

      if (document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) {
        initialized = true;
        applyConsent("granted");
        return;
      }

      initialized = true;
      ensureGtag();
      window.gtag!("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      applyConsent("granted");
      window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const script = document.createElement("script");
      script.async = true;
      script.dataset.gtmId = GTM_ID;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };

    const handleConsentChange = (event: Event) => {
      const choice = (event as CustomEvent<CookieConsentChoice>).detail;
      if (choice === "accepted") {
        initialize();
      } else if (choice === "rejected") {
        if (initialized || document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) {
          applyConsent("denied");
        }
      }
    };

    try {
      if (localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === "accepted") {
        initialize();
      }
    } catch {
      // Wait for an explicit consent action if storage is unavailable.
    }

    window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, handleConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, handleConsentChange);
  }, []);

  return null;
}
