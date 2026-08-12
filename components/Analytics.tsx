"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { STORAGE_KEY } from "./CookieConsent";

// GA4 measurement ID. NEEDS A REAL ID before launch — see .env.local.example.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Loads Google Analytics only if an ID is configured AND the visitor has
// accepted analytics cookies via the CookieConsent banner.
export default function Analytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    try {
      const consent = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (consent?.analytics) setEnabled(true);
    } catch {}
    // ponytail: consent is read once on mount, so accepting analytics in the
    // banner activates tracking on the next page load, not live mid-session.
    // Upgrade to a storage event listener if that gap matters.
  }, []);

  if (!GA_ID || !enabled) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
