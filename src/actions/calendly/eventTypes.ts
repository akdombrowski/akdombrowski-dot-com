import "server-only";

import { getProviderToken } from "@/providerToken";
import type { Profile } from "next-auth";

export interface CalendlyEventType {
  active: boolean;
  admin_managed: boolean;
  booking_method: string;
  color: string;
  created_at: string;
  custom_questions: Array<string>; //any; //[Array],
  deleted_at?: string;
  description_html?: string;
  description_plain?: string;
  duration: 15;
  internal_note?: string;
  kind: "solo";
  locations?: string;
  name: "15 Minute Meeting";
  pooling_type?: string;
  position: 0;
  profile: Profile; // !TODO: update! this is definitely not correct //any; //[Object],
  scheduling_url: string;
  secret: boolean;
  slug: string;
  type: string;
  updated_at: string;
  uri: string;
}

async function getAllEventTypes() {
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
    const body = await response.json();
    return body.collection as CalendlyEventType[];
  } catch {
    return null;
  }
}

export default async function getActiveEventTypes(): Promise<
  { [key: string]: CalendlyEventType } | { error: string }
> {
  const allEventTypes = await getAllEventTypes();
  if (allEventTypes) {
    let activeEventTypes = {};
    for (const event of allEventTypes) {
      if (event.active) {
        const name = event.name;
        activeEventTypes = { ...activeEventTypes, [name]: { ...event } };
      }
    }
    return activeEventTypes;
  }

  return { error: "no event types returned" };
}
