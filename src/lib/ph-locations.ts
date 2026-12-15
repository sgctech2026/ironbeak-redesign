import { functionUrl } from "./functions-base";

export const PH_LOCATIONS_ENDPOINT = functionUrl("ph-locations");

export type LocationOption = { id: string; name: string };

type ApiRow = Record<string, unknown>;

async function fetchLevel(params: string, idKey: string, nameKey: string): Promise<LocationOption[]> {
  const res = await fetch(`${PH_LOCATIONS_ENDPOINT}?${params}`, {
    headers: { "Content-Type": "application/json" },
  });
  let json: { ok?: boolean; data?: ApiRow[]; error?: unknown } | null = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  if (!res.ok || !json?.ok || !Array.isArray(json.data)) {
    throw new Error("Hindi makuha ang listahan ng lokasyon. Subukan ulit.");
  }
  return json.data
    .map((row) => ({ id: String(row[idKey] ?? ""), name: String(row[nameKey] ?? "") }))
    .filter((o) => o.id && o.name)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const fetchProvinces = () => fetchLevel("level=provinces", "province_id", "province_name");

export const fetchDistricts = (provinceId: string) =>
  fetchLevel(`level=districts&province_id=${encodeURIComponent(provinceId)}`, "district_id", "district_name");

export const fetchCommunes = (districtId: string) =>
  fetchLevel(`level=communes&district_id=${encodeURIComponent(districtId)}`, "commune_id", "commune_name");
