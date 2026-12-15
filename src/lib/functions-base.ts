/**
 * Base URL for Supabase Edge Functions, derived from VITE_SUPABASE_URL so it
 * always points at the project configured in .env (never a hardcoded ref).
 */
const RAW = (import.meta.env['VITE_SUPABASE_URL'] as string | undefined) ?? "";

export const FUNCTIONS_BASE = `${RAW.replace(/\/+$/, "")}/functions/v1`;

export function functionUrl(name: string): string {
  return `${FUNCTIONS_BASE}/${name}`;
}
