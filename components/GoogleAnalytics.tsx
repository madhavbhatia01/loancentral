"use client";

import { useEffect } from "react";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
  type CookieConsentChoice,
} from "@/components/CookieConsent";

const GA4_MEASUREMENT_ID = "G-Y7JTYK3GRV";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalytics() {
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

    const sendPageView = (pagePath = `${window.location.pathname}${window.location.search}`) => {
      window.gtag?.("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
        page_path: pagePath,
      });
    };

    const initialize = () => {
      ensureGtag();
      const hasGoogleTag = Boolean(
        document.querySelector(`script[data-ga4-id="${GA4_MEASUREMENT_ID}"]`),
      );

      if (!initialized && !hasGoogleTag) {
        window.gtag!("consent", "default", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
        applyConsent("granted");
        window.gtag!("js", new Date());
        window.gtag!("config", GA4_MEASUREMENT_ID);

        const script = document.createElement("script");
        script.async = true;
        script.dataset.ga4Id = GA4_MEASUREMENT_ID;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
        document.head.appendChild(script);
      } else {
        applyConsent("granted");
      }

      initialized = true;
    };

    const handleConsentChange = (event: Event) => {
      const choice = (event as CustomEvent<CookieConsentChoice>).detail;
      if (choice === "accepted") {
        const hadGoogleTag = Boolean(
          document.querySelector(`script[data-ga4-id="${GA4_MEASUREMENT_ID}"]`),
        );
        initialize();
        if (hadGoogleTag) sendPageView();
      } else if (
        choice === "rejected" &&
        (initialized ||
          document.querySelector(`script[data-ga4-id="${GA4_MEASUREMENT_ID}"]`))
      ) {
        applyConsent("denied");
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
