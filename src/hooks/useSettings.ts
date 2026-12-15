import { useSyncExternalStore } from "react";
import { supabase } from "@/lib/supabase";
import {
  ANNOUNCEMENT,
  BRAND,
  LEGAL_DISCLAIMER,
  LOGO_URL,
  SHIPPING,
} from "@/config/draft-content";
import { MESSENGER_URL } from "@/config/official-pages";

export type SiteSettings = {
  announcement: string;
  brand_name: string;
  tagline: string;
  logo_url: string;
  shipping_fee: number;
  shipping_label: string;
  contact_messenger: string | null;
  contact_phone: string | null;
  legal_disclaimer: string;
};

/** Instant, never-blank defaults from static config. */
export const FALLBACK_SETTINGS: SiteSettings = {
  announcement: ANNOUNCEMENT,
  brand_name: BRAND.name,
  tagline: BRAND.tagline,
  logo_url: LOGO_URL,
  shipping_fee: SHIPPING.fee,
  shipping_label: SHIPPING.feeLabel,
  contact_messenger: MESSENGER_URL,
  contact_phone: null,
  legal_disclaimer: LEGAL_DISCLAIMER,
};

type Row = { key: string; value: unknown };

// Module-level cache so every consumer paints the same values with no refetch flash.
let cache: SiteSettings = FALLBACK_SETTINGS;
let state: { loading: boolean; error: string | null } = { loading: true, error: null };
let inFlight: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function str(v: unknown, fb: string): string {
  return typeof v === "string" && v.trim() !== "" ? v : fb;
}
function num(v: unknown, fb: number): number {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
  return fb;
}
function nullableStr(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v : null;
}

function load() {
  if (inFlight) return inFlight;
  inFlight = (async () => {
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error) {
      state = { loading: false, error: error.message };
      emit();
      return;
    }
    const map = new Map<string, unknown>();
    for (const r of (data ?? []) as Row[]) map.set(r.key, r.value);
    cache = {
      announcement: str(map.get("announcement"), FALLBACK_SETTINGS.announcement),
      brand_name: str(map.get("brand_name"), FALLBACK_SETTINGS.brand_name),
      tagline: str(map.get("tagline"), FALLBACK_SETTINGS.tagline),
      logo_url: str(map.get("logo_url"), FALLBACK_SETTINGS.logo_url),
      shipping_fee: num(map.get("shipping_fee"), FALLBACK_SETTINGS.shipping_fee),
      shipping_label: str(map.get("shipping_label"), FALLBACK_SETTINGS.shipping_label),
      contact_messenger: nullableStr(map.get("contact_messenger")) ?? MESSENGER_URL,
      contact_phone: nullableStr(map.get("contact_phone")),
      legal_disclaimer: str(map.get("legal_disclaimer"), FALLBACK_SETTINGS.legal_disclaimer),
    };
    state = { loading: false, error: null };
    emit();
  })();
  return inFlight;
}

type Snapshot = { settings: SiteSettings; loading: boolean; error: string | null };

// Snapshots must be referentially stable between store changes.
const SERVER_SNAPSHOT: Snapshot = { settings: FALLBACK_SETTINGS, loading: true, error: null };
let clientSnapshot: Snapshot = SERVER_SNAPSHOT;

function getSnapshot(): Snapshot {
  if (
    clientSnapshot.settings !== cache ||
    clientSnapshot.loading !== state.loading ||
    clientSnapshot.error !== state.error
  ) {
    clientSnapshot = { settings: cache, ...state };
  }
  return clientSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  void load();
  return () => {
    listeners.delete(listener);
  };
}

/**
 * useSyncExternalStore keeps hydration on the static fallback (what the server
 * rendered) and only then switches to the loaded values, so components that
 * hydrate late never mismatch the server HTML.
 */
export function useSettings() {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT);
}

export default useSettings;
