import "server-only";

import { getProviderToken } from "@/providerToken";

export interface CalendlyEventType {
  name: string;
  duration: number;
}

export default async function getActiveEventTypes(): Promise<CalendlyEventType[] | null> {
  const token = await getProviderToken("calendly");
  const userURI = token?.calendlyAccount?.uri;
  if (!token || !userURI) return null;

  const url = new URL("https://api.calendly.com/event_types/");
  url.searchParams.set("user", userURI);
  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token.access_token}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const { collection } = await response.json();
    if (!Array.isArray(collection)) return null;
    return collection
      .filter(
        (event) =>
          event?.active === true &&
          event.secret === false &&
          typeof event.name === "string" &&
          Number.isFinite(event.duration),
      )
      .map(({ name, duration }) => ({ name, duration }));
  } catch {
    return null;
  }
}
