type EventPayload = Record<string, string | number | boolean | null | undefined>;

export function trackServerEvent(eventName: string, payload: EventPayload): void {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[analytics] ${eventName}`, payload);
  }
}
