/**
 * Supabase Edge Function: meta-capi  (Deno)
 * Sends server-side events to the Meta Conversions API (CAPI).
 *
 * This project uses an EXTERNAL Supabase instance, so deploy manually:
 *   supabase secrets set META_CAPI_TOKEN=<your token> --project-ref xwnzyfcfpgitzvxtwhwy
 *   supabase functions deploy meta-capi --no-verify-jwt --project-ref xwnzyfcfpgitzvxtwhwy
 * (Copy this file to supabase/functions/meta-capi/index.ts in your deploy checkout.)
 *
 * SECURITY: the access token is read ONLY from the env secret META_CAPI_TOKEN.
 * It is never hardcoded, never returned to the client, never logged.
 * All PII (email / phone / name / city / state / zip) is SHA-256 hashed.
 */

const PIXEL_ID = Deno.env.get("META_PIXEL_ID") ?? "3286078584912856";
const API_VERSION = "v21.0";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ALLOWED_EVENTS = new Set([
  "Purchase",
  "InitiateCheckout",
  "ViewContent",
  "AddToCart",
  "Lead",
]);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

/** SHA-256 hex of a normalized string (Meta requirement for PII). */
async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const normText = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ") || null;
const normTight = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "") || null;

/** PH phone -> digits with country code (no "+"), as Meta expects. */
function normPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("63")) return digits;
  if (digits.startsWith("0")) return `63${digits.slice(1)}`;
  if (digits.length === 10) return `63${digits}`;
  return digits;
}

async function hashOne(
  value: unknown,
  normalize: (s: string) => string | null = normText,
): Promise<string | null> {
  if (typeof value !== "string") return null;
  const n = normalize(value);
  if (!n) return null;
  return await sha256(n);
}

type Payload = {
  event_name?: string;
  event_id?: string;
  event_time?: number;
  event_source_url?: string;
  value?: number;
  currency?: string;
  order_id?: string;
  num_items?: number;
  content_ids?: string[];
  contents?: { id: string; quantity?: number }[];
  fbp?: string;
  fbc?: string;
  test_event_code?: string;
  customer?: {
    email?: string;
    phone?: string;
    first_name?: string;
    last_name?: string;
    full_name?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
    external_id?: string;
  };
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  const token = Deno.env.get("META_CAPI_TOKEN");
  if (!token) {
    console.error("[meta-capi] missing META_CAPI_TOKEN secret");
    return json({ ok: false, error: "Server not configured" }, 500);
  }

  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const eventName = typeof body.event_name === "string" ? body.event_name : "";
  if (!ALLOWED_EVENTS.has(eventName)) {
    return json({ ok: false, error: "Unsupported event_name" }, 400);
  }
  if (typeof body.event_id !== "string" || !body.event_id) {
    return json({ ok: false, error: "event_id is required for deduplication" }, 400);
  }

  const c = body.customer ?? {};
  let firstName = c.first_name;
  let lastName = c.last_name;
  if (!firstName && !lastName && typeof c.full_name === "string") {
    const parts = c.full_name.trim().split(/\s+/);
    firstName = parts[0];
    lastName = parts.length > 1 ? parts[parts.length - 1] : undefined;
  }

  const clientIp = (req.headers.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || undefined;
  const userAgent = req.headers.get("user-agent") ?? undefined;

  const user_data: Record<string, unknown> = {};
  const em = await hashOne(c.email, normTight);
  const ph = await hashOne(c.phone, normPhone);
  const fn = await hashOne(firstName);
  const ln = await hashOne(lastName);
  const ct = await hashOne(c.city, normTight);
  const st = await hashOne(c.state, normTight);
  const zp = await hashOne(c.zip, normTight);
  const country = await hashOne(c.country ?? "ph", normTight);
  const externalId = await hashOne(c.external_id, normTight);

  if (em) user_data["em"] = [em];
  if (ph) user_data["ph"] = [ph];
  if (fn) user_data["fn"] = [fn];
  if (ln) user_data["ln"] = [ln];
  if (ct) user_data["ct"] = [ct];
  if (st) user_data["st"] = [st];
  if (zp) user_data["zp"] = [zp];
  if (country) user_data["country"] = [country];
  if (externalId) user_data["external_id"] = [externalId];
  if (clientIp) user_data["client_ip_address"] = clientIp;
  if (userAgent) user_data["client_user_agent"] = userAgent;
  if (typeof body.fbp === "string" && body.fbp) user_data["fbp"] = body.fbp;
  if (typeof body.fbc === "string" && body.fbc) user_data["fbc"] = body.fbc;

  const custom_data: Record<string, unknown> = { currency: body.currency ?? "PHP" };
  if (typeof body.value === "number") custom_data["value"] = body.value;
  if (typeof body.num_items === "number") custom_data["num_items"] = body.num_items;
  if (Array.isArray(body.contents) && body.contents.length) {
    custom_data["contents"] = body.contents;
    custom_data["content_type"] = "product";
  }
  if (Array.isArray(body.content_ids) && body.content_ids.length) {
    custom_data["content_ids"] = body.content_ids;
    custom_data["content_type"] = "product";
  }
  if (typeof body.order_id === "string" && body.order_id) custom_data["order_id"] = body.order_id;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: eventName,
        event_time:
          typeof body.event_time === "number" ? body.event_time : Math.floor(Date.now() / 1000),
        event_id: body.event_id,
        action_source: "website",
        ...(body.event_source_url ? { event_source_url: body.event_source_url } : {}),
        user_data,
        custom_data,
      },
    ],
  };
  if (typeof body.test_event_code === "string" && body.test_event_code) {
    payload["test_event_code"] = body.test_event_code;
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const result = (await res.json().catch(() => null)) as
      | {
          events_received?: number;
          fbtrace_id?: string;
          error?: { message?: string; code?: number };
        }
      | null;

    if (!res.ok) {
      // Token is never included in logs.
      console.error("[meta-capi] graph error", {
        status: res.status,
        event_name: eventName,
        event_id: body.event_id,
        message: result?.error?.message ?? "unknown",
        code: result?.error?.code ?? null,
      });
      return json({ ok: false, error: "Meta CAPI rejected the event" }, 502);
    }

    return json({
      ok: true,
      event_name: eventName,
      event_id: body.event_id,
      events_received: result?.events_received ?? null,
      fbtrace_id: result?.fbtrace_id ?? null,
    });
  } catch (err) {
    console.error("[meta-capi] request failed", {
      event_name: eventName,
      event_id: body.event_id,
      message: err instanceof Error ? err.message : "unknown",
    });
    return json({ ok: false, error: "Failed to reach Meta CAPI" }, 502);
  }
});