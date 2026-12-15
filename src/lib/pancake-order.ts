import { functionUrl } from "./functions-base";

export const PANCAKE_ORDER_ENDPOINT = functionUrl("ironbeak-pancake-order");

import type { SkuKey } from "./sku";

export type PancakeOrderPayload = {
  pack: SkuKey;
  full_name: string;
  phone: string;
  street: string;
  landmark: string;
  customer_note: string;
  province_id: string;
  district_id: string;
  commune_id: string;
  attribution: unknown;
  hp: string;
  aff_code?: string | null;
};

export async function submitPancakeOrder(
  payload: PancakeOrderPayload,
): Promise<{ ok: true; orderId: number | null; total: number | null } | { ok: false; error: string }> {
  // Capture affiliate code from localStorage
  let validAff: string | null = null;
  if (typeof window !== "undefined") {
    const affCode = localStorage.getItem("aff_code");
    const affTs = Number(localStorage.getItem("aff_ts") || "0");
    const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
    validAff = affCode && Date.now() - affTs < SEVEN_DAYS ? affCode : null;
  }

  const res = await fetch(PANCAKE_ORDER_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      aff_code: validAff,
    }),
  });

  let json:
    | {
        ok?: boolean;
        order_id?: number | string;
        total?: number;
        error?: { message?: string } | string;
        message?: string;
      }
    | null = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  const msg =
    (typeof json?.error === "object" ? json?.error?.message : json?.error) ||
    json?.message ||
    `Hindi naipadala ang order (${res.status}).`;

  if (!res.ok || !json?.ok) return { ok: false, error: msg };
  const rawId = json.order_id;
  const orderId =
    typeof rawId === "number" && Number.isFinite(rawId)
      ? rawId
      : typeof rawId === "string" && rawId.trim() !== "" && Number.isFinite(Number(rawId))
        ? Number(rawId)
        : null;
  return { ok: true, orderId, total: typeof json.total === "number" ? json.total : null };
}
