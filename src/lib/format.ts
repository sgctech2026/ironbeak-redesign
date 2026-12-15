/** ₱1,998 — whole pesos with thousands separators. */
export const peso = (n: number) => `₱${Math.round(n).toLocaleString("en-PH")}`;

/** "3 Bote" -> "bote", "1 Set" -> "set" */
export const unitOfLabel = (label: string | null | undefined) =>
  label?.trim().split(/\s+/)[1]?.toLowerCase() ?? "bote";
