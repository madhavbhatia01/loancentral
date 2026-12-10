"use client";

import { useEffect, useState } from "react";
import { GA4_MEASUREMENT_ID, GA4_OPT_OUT_STORAGE_KEY } from "@/components/analyticsConfig";

export default function AnalyticsSettingsButton() {
  const [optedOut, setOptedOut] = useState(false);

  useEffect(() => {
    setOptedOut(localStorage.getItem(GA4_OPT_OUT_STORAGE_KEY) === "true");
  }, []);

  const toggleAnalytics = () => {
    const nextOptOut = !optedOut;
    localStorage.setItem(GA4_OPT_OUT_STORAGE_KEY, String(nextOptOut));
    const browserWindow = window as unknown as Record<string, unknown>;
    browserWindow[`ga-disable-${GA4_MEASUREMENT_ID}`] = nextOptOut;
    window.location.reload();
  };

  return (
    <button type="button" onClick={toggleAnalytics} className="hover:text-blue-600">
      {optedOut ? "Enable analytics" : "Turn off analytics"}
    </button>
  );
}
