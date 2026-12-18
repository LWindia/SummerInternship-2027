// Sends conversion events to Google Analytics 4 / Google Tag Manager when one is
// installed (see GoogleAnalytics in app/layout.tsx, enabled by NEXT_PUBLIC_GA_ID).
// Without analytics this does nothing, so it is always safe to call.

type EventName =
  | "brochure_download" // brochure form submitted and PDF downloaded
  | "brochure_request" // brochure form submitted for a program without a PDF yet
  | "generate_lead" // counselling pop-up submitted
  | "whatsapp_click"; // any WhatsApp counselling button

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: EventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...params });
    }
  } catch {
    // analytics must never break a form or a button
  }
}
