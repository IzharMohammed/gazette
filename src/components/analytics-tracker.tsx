"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params || {});
  }
}

export function AnalyticsTracker() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
  const pathname = usePathname();

  // Track page changes (including state/district/city pages) when GA4 is configured
  useEffect(() => {
    if (!gaId) return;
    trackEvent("page_view", {
      page_path: pathname,
      page_category: pathname.startsWith("/locations") || pathname.startsWith("/gazette-name-change")
        ? "location_seo"
        : "site_page",
    });
  }, [gaId, pathname]);

  // Delegated tracking for tel: and WhatsApp clicks across all pages
  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          page_path: window.location.pathname,
          link_url: href,
        });
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackEvent("whatsapp_click", {
          page_path: window.location.pathname,
          link_url: href,
        });
      }
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
