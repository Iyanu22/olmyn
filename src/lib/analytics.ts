declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Records an event where Google Tag Manager or GA4 will pick it up once installed. Sends nothing by itself. */
export function track(event: string, details: Record<string, string> = {}) {
  (window.dataLayer ??= []).push({ event, ...details });
}
