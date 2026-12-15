export type CheckoutForm = {
  fullName: string;
  phone: string;
  phoneAlt: string;
  province: string;
  provinceId: string;
  city: string;
  districtId: string;
  barangay: string;
  communeId: string;
  street: string;
  landmark: string;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof CheckoutForm, string>>;

// Accepts 09XXXXXXXXX, +639XXXXXXXXX, 639XXXXXXXXX (spaces/dashes tolerated)
export function normalizePHPhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  let d = digits.startsWith("+") ? digits.slice(1) : digits;
  if (d.startsWith("63") && d.length === 12) d = "0" + d.slice(2);
  if (d.startsWith("9") && d.length === 10) d = "0" + d;
  if (/^09\d{9}$/.test(d)) return d;
  return null;
}

export function validateCheckout(f: CheckoutForm): FieldErrors {
  const e: FieldErrors = {};
  if (!f.fullName.trim()) e.fullName = "Kailangan ang buong pangalan.";
  else if (f.fullName.trim().length < 3) e.fullName = "Masyadong maikli ang pangalan.";

  if (!f.phone.trim()) e.phone = "Kailangan ang numero ng cellphone.";
  else if (!normalizePHPhone(f.phone)) e.phone = "Gamitin ang format na 09XXXXXXXXX.";

  if (f.phoneAlt.trim() && !normalizePHPhone(f.phoneAlt))
    e.phoneAlt = "Gamitin ang format na 09XXXXXXXXX.";

  if (!f.provinceId.trim()) e.province = "Pumili ng probinsya.";
  if (!f.districtId.trim()) e.city = "Pumili ng lungsod o bayan.";
  if (!f.communeId.trim()) e.barangay = "Pumili ng barangay.";

  if (!f.street.trim()) e.street = "Kailangan ang street o purok.";
  else if (f.street.trim().length < 5) e.street = "Mas detalyado sana ang address.";

  return e;
}

export const EMPTY_FORM: CheckoutForm = {
  fullName: "",
  phone: "",
  phoneAlt: "",
  province: "",
  provinceId: "",
  city: "",
  districtId: "",
  barangay: "",
  communeId: "",
  street: "",
  landmark: "",
  notes: "",
};