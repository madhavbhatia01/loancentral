"use client";

import { useEffect } from "react";
import { GA4_MEASUREMENT_ID, GA4_OPT_OUT_STORAGE_KEY } from "@/components/analyticsConfig";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __loanCentralGa4Initialized?: boolean;
  }
}

export default function GoogleAnalytics() {
  useEffect(() => {
    if (window.__loanCentralGa4Initialized) return;
    window.__loanCentralGa4Initialized = true;

    const gaDisableKey = `ga-disable-${GA4_MEASUREMENT_ID}`;
    const browserWindow = window as unknown as Record<string, unknown>;
    let optedOut = false;
    try {
      optedOut = localStorage.getItem(GA4_OPT_OUT_STORAGE_KEY) === "true";
    } catch {
      // Keep automatic analytics working when browser storage is unavailable.
    }
    if (optedOut) {
      browserWindow[gaDisableKey] = true;
      return;
    }
    browserWindow[gaDisableKey] = false;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer!.push(args));

    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA4_MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.dataset.ga4Id = GA4_MEASUREMENT_ID;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}
