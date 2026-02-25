type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

export function trackClientEvent(eventName: string, payload: AnalyticsPayload) {
  if (typeof window === "undefined") {
    return;
  }

  if (process.env.NODE_ENV !== "production") {
    console.info(`[analytics-client] ${eventName}`, payload);
  }

  (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer?.push({
    event: eventName,
    ...payload,
  });
}
