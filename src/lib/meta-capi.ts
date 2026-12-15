/**
 * Client helper: forwards Meta events to the "meta-capi" edge function so they
 * are also sent server-side (Conversions API) and deduplicated with the browser
 * Pixel through a shared event_id.
 *
 * No access token here — it lives only in the edge function secret META_CAPI_TOKEN.
 */

import { functionUrl } from "./functions-base";

export const META_CAPI_ENDPOINT = functionUrl("meta-capi");

const ANON_KEY = (import.meta.env['VITE_SUPABASE_ANON_KEY'] as string | undefined) ?? "";

export type CapiCustomer = {
  email?: string;
  phone?: string;
  full_name?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  external_id?: string;
};

export type CapiEvent = {
  event_name: "Purchase" | "InitiateCheckout" | "ViewContent" | "AddToCart";
  /** MUST match the browser Pixel eventID for deduplication. */
  event_id: string;
  value?: number | null;
  currency?: string;
  num_items?: number;
  order_id?: string;
  contents?: { id: string; quantity?: number }[];
  content_ids?: string[];
  customer?: CapiCustomer;
};

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m?.[1] ? decodeURIComponent(m[1]) : undefined;
}

/** Fire-and-forget: never blocks or breaks the checkout flow. */
export async function sendCapiEvent(event: CapiEvent): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const body = {
      ...event,
      value: event.value ?? undefined,
      currency: event.currency ?? "PHP",
      event_time: Math.floor(Date.now() / 1000),
      event_source_url: window.location.href,
      fbp: readCookie("_fbp"),
      fbc: readCookie("_fbc"),
    };
    await fetch(META_CAPI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(ANON_KEY ? { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` } : {}),
      },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch {
    /* tracking must never break UX */
  }
}