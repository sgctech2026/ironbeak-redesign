import { useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, AlertTriangle, Check, Loader2, MapPin, User } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import {
  EMPTY_FORM,
  normalizePHPhone,
  validateCheckout,
  type CheckoutForm as CheckoutFormType,
  type FieldErrors,
} from "@/lib/validation";
import { useSettings } from "@/hooks/useSettings";
import { peso } from "@/lib/format";
import type { Selection } from "@/lib/selection";
import { freeGiftFor } from "@/config/promo";
import { submitPancakeOrder } from "@/lib/pancake-order";
import { sendCapiEvent } from "@/lib/meta-capi";
import { newEventId, trackPixel } from "@/lib/meta-pixel";
import { toSku } from "@/lib/sku";
import { LocationSelect } from "@/components/checkout/LocationSelect";
import { fetchCommunes, fetchDistricts, fetchProvinces, type LocationOption } from "@/lib/ph-locations";
import { ContactTrigger } from "@/context/ContactContext";

type Props = { selection: Selection };

type FieldKey = keyof CheckoutFormType;

type FieldConfig = {
  name: FieldKey;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  inputMode?: "text" | "numeric" | "tel";
  autoComplete?: string;
  maxLength?: number;
  helper?: string;
  textarea?: boolean;
};

const GROUP1: FieldConfig[] = [
  { name: "fullName", label: "Buong Pangalan", required: true, placeholder: "Juan Dela Cruz", autoComplete: "name", inputMode: "text" },
  { name: "phone", label: "Cellphone Number", required: true, placeholder: "09XXXXXXXXX", type: "tel", inputMode: "numeric", autoComplete: "tel", maxLength: 13, helper: "Dito ka namin tatawagan para kumpirmahin ang order." },
];

const GROUP2: FieldConfig[] = [
  { name: "street", label: "Street / Purok / Bahay Blg.", required: true, placeholder: "Hal. 123 Purok 4, Sitio Mabini", autoComplete: "street-address" },
  { name: "landmark", label: "Landmark (opsyonal)", placeholder: "Hal. katapat ng barangay hall", helper: "Nakakatulong ito sa rider para mahanap agad ang bahay mo." },
];

export function CheckoutForm({ selection }: Props) {
  const navigate = useNavigate();
  const { settings } = useSettings();
  const [form, setForm] = useState<CheckoutFormType>(EMPTY_FORM);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const fieldRefs = useRef<Partial<Record<FieldKey, HTMLElement | null>>>({});
  const [provinces, setProvinces] = useState<LocationOption[]>([]);
  const [districts, setDistricts] = useState<LocationOption[]>([]);
  const [communes, setCommunes] = useState<LocationOption[]>([]);
  const [locLoading, setLocLoading] = useState<{ p: boolean; d: boolean; c: boolean }>({ p: true, d: false, c: false });
  const [locError, setLocError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchProvinces()
      .then((list) => { if (active) setProvinces(list); })
      .catch((err: unknown) => { if (active) setLocError(err instanceof Error ? err.message : "Hindi makuha ang lokasyon."); })
      .finally(() => { if (active) setLocLoading((s) => ({ ...s, p: false })); });
    return () => { active = false; };
  }, []);

  const markTouched = (name: FieldKey) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateCheckout(form));
  };

  const pickProvince = (opt: LocationOption) => {
    const next = { ...form, province: opt.name, provinceId: opt.id, city: "", districtId: "", barangay: "", communeId: "" };
    setForm(next);
    setTouched((t) => ({ ...t, province: true }));
    setErrors(validateCheckout(next));
    setDistricts([]);
    setCommunes([]);
    setLocError(null);
    setLocLoading((s) => ({ ...s, d: true }));
    fetchDistricts(opt.id)
      .then(setDistricts)
      .catch((err: unknown) => setLocError(err instanceof Error ? err.message : "Hindi makuha ang lungsod."))
      .finally(() => setLocLoading((s) => ({ ...s, d: false })));
  };

  const pickDistrict = (opt: LocationOption) => {
    const next = { ...form, city: opt.name, districtId: opt.id, barangay: "", communeId: "" };
    setForm(next);
    setTouched((t) => ({ ...t, city: true }));
    setErrors(validateCheckout(next));
    setCommunes([]);
    setLocError(null);
    setLocLoading((s) => ({ ...s, c: true }));
    fetchCommunes(opt.id)
      .then(setCommunes)
      .catch((err: unknown) => setLocError(err instanceof Error ? err.message : "Hindi makuha ang barangay."))
      .finally(() => setLocLoading((s) => ({ ...s, c: false })));
  };

  const pickCommune = (opt: LocationOption) => {
    const next = { ...form, barangay: opt.name, communeId: opt.id };
    setForm(next);
    setTouched((t) => ({ ...t, barangay: true }));
    setErrors(validateCheckout(next));
  };

  const setFieldRef = (name: FieldKey) => (el: HTMLElement | null) => {
    fieldRefs.current[name] = el;
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldKey;
    const value = e.target.value;
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (touched[name]) setErrors(validateCheckout(next));
      return next;
    });
  };

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldKey;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateCheckout(form));
  };

  const scrollToField = (name: FieldKey) => {
    const el = fieldRefs.current[name];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
    setTimeout(() => (el as HTMLInputElement).focus?.(), 300);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const errs = validateCheckout(form);
    setErrors(errs);
    const allTouched: Partial<Record<FieldKey, boolean>> = {};
    (Object.keys(form) as FieldKey[]).forEach((k) => (allTouched[k] = true));
    setTouched(allTouched);
    setShowSummary(Object.keys(errs).length > 0);

    if (Object.keys(errs).length > 0) {
      const order: FieldKey[] = [
        "fullName", "phone", "phoneAlt", "province", "city", "barangay", "street",
      ];
      const first = order.find((k) => errs[k]);
      if (first) scrollToField(first);
      return;
    }

    const shippingFee = settings.shipping_fee ?? 0;
    const subtotal = selection.price;
    const total = subtotal != null ? subtotal + shippingFee : null;
    const phone = normalizePHPhone(form.phone) ?? form.phone.trim();
    const phoneAlt = normalizePHPhone(form.phoneAlt) || null;
    void total;

    const buildPayload = (id: string | null, ref: string) => ({
      id,
      ref,
      createdAt: new Date().toISOString(),
      customer: { ...form, phone, phoneAlt: phoneAlt ?? "" },
      order: {
        id: selection.id,
        kind: selection.kind,
        label: selection.label,
        qty: selection.qty,
        price: selection.price,
      },
      payment: "COD",
      shippingFee,
      draft: true,
    });

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await submitPancakeOrder({
        pack: toSku(selection.productId, selection.qty),
        full_name: form.fullName.trim(),
        phone,
        province_id: form.provinceId,
        district_id: form.districtId,
        commune_id: form.communeId,
        street: form.street.trim(),
        landmark: form.landmark.trim(),
        // Promo gift has no Pancake item yet: put it first in the note so the team packs it.
        customer_note: [freeGiftFor(selection.productId, selection.qty)?.orderNote, form.notes.trim()]
          .filter(Boolean)
          .join(" | "),
        attribution:
          (typeof window !== "undefined" &&
            (window as unknown as { __SGC_ATTRIBUTION__?: unknown }).__SGC_ATTRIBUTION__) ||
          null,
        hp: honeypot,
      });
      if (!res.ok) {
        console.error("[checkout] order submit failed:", res.error);
        setSubmitError(res.error);
        setSubmitting(false);
        return;
      }
      const ref = res.orderId != null ? `IB-${res.orderId}` : "";
      const purchaseEventId = res.orderId != null ? `ib-purchase-${res.orderId}` : newEventId("purchase");
      try {
        sessionStorage.setItem("ib_purchase_event_id", purchaseEventId);
      } catch {
        /* ignore */
      }
      trackPixel(
        "Purchase",
        {
          currency: "PHP",
          ...(selection.price != null ? { value: selection.price } : {}),
          num_items: selection.qty ?? 1,
          content_type: "product",
          contents: [{ id: selection.productId ?? selection.id, quantity: selection.qty ?? 1 }],
          ...(ref ? { order_id: ref } : {}),
        },
        purchaseEventId,
      );
      // Server-side CAPI mirror — same event_id so Meta deduplicates it.
      void sendCapiEvent({
        event_name: "Purchase",
        event_id: purchaseEventId,
        value: selection.price,
        num_items: selection.qty ?? 1,
        ...(ref ? { order_id: ref } : {}),
        contents: [
          { id: String(selection.productId ?? selection.id), quantity: selection.qty ?? 1 },
        ],
        customer: {
          full_name: form.fullName.trim(),
          phone,
          city: form.city?.trim() || undefined,
          state: form.province?.trim() || undefined,
          country: "ph",
        },
      });
      sessionStorage.setItem(
        "ib_last_order",
        JSON.stringify(buildPayload(res.orderId != null ? String(res.orderId) : null, ref)),
      );
      navigate({ to: "/salamat" });
    } catch (err) {
      console.error("[checkout] order submit error:", err);
      setSubmitError(
        err instanceof Error ? err.message : "Hindi naipadala ang order. Subukan ulit.",
      );
      setSubmitting(false);
    }
  };

  const renderField = (cfg: FieldConfig) => {
    const value = form[cfg.name];
    const err = errors[cfg.name];
    const isTouched = touched[cfg.name];
    const showErr = !!err && isTouched;
    const showValid = isTouched && !err && value.trim().length > 0 && !cfg.textarea;
    const errId = `err-${cfg.name}`;
    const helperId = `help-${cfg.name}`;

    const baseCls = `w-full rounded-[var(--ib-radius)] bg-[color:var(--ib-surface)] text-[16px] text-[color:var(--ib-text)] transition-colors placeholder:opacity-70 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60`;
    const stateCls = showErr
      ? "border-2 border-[color:var(--ib-cta)]"
      : showValid
        ? "border-2 border-[rgba(0,230,118,0.5)]"
        : "border-2 border-[color:var(--ib-border)] focus:border-[color:var(--ib-gold)]";
    const focusRing = "focus:shadow-[0_0_0_3px_rgba(255,193,7,0.18)]";
    const commonProps = {
      id: cfg.name,
      name: cfg.name,
      value,
      onChange,
      onBlur,
      placeholder: cfg.placeholder,
      disabled: submitting,
      readOnly: submitting,
      autoComplete: cfg.autoComplete,
      "aria-invalid": showErr ? true : undefined,
      "aria-describedby": showErr ? errId : cfg.helper ? helperId : undefined,
    } as const;

    return (
      <div key={cfg.name} className="mb-[18px]">
        <label
          htmlFor={cfg.name}
          className="mb-2 block text-[14px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-text)]"
        >
          {cfg.label}
          {cfg.required && <span className="text-[color:var(--ib-gold)]"> *</span>}
        </label>
        <div className="relative">
          {cfg.textarea ? (
            <textarea
              ref={setFieldRef(cfg.name) as (el: HTMLTextAreaElement | null) => void}
              {...commonProps}
              rows={4}
              className={`${baseCls} ${stateCls} ${focusRing} min-h-[100px] resize-y px-4 py-3.5`}
            />
          ) : (
            <input
              ref={setFieldRef(cfg.name) as (el: HTMLInputElement | null) => void}
              type={cfg.type ?? "text"}
              inputMode={cfg.inputMode}
              maxLength={cfg.maxLength}
              {...commonProps}
              className={`${baseCls} ${stateCls} ${focusRing} min-h-[56px] px-4`}
            />
          )}
          {showValid && !cfg.textarea && (
            <Check
              size={18}
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[color:var(--ib-success)]"
            />
          )}
        </div>
        {cfg.helper && !showErr && (
          <p id={helperId} className="mt-1.5 text-[13px] text-[color:var(--ib-muted)]">
            {cfg.helper}
          </p>
        )}
        {showErr && (
          <p
            id={errId}
            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[color:var(--ib-cta)]"
          >
            <AlertCircle size={14} aria-hidden />
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="hp">Company</label>
        <input
          id="hp"
          name="hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {showSummary && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-[var(--ib-radius)] px-4 py-3.5"
          style={{
            background: "rgba(255,59,48,0.10)",
            border: "1px solid var(--ib-cta)",
          }}
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
          <p className="text-[14px] font-bold text-[color:var(--ib-text)]">
            May kulang o mali sa form. Pakitingnan ang mga naka-pula.
          </p>
        </div>
      )}

      <section
        className="rounded-[16px] border border-[color:var(--ib-border)] bg-[rgba(255,255,255,0.03)] p-5"
      >
        <h2 className="mb-4 flex items-center gap-2 text-[13px] font-black uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">
          <User size={16} aria-hidden />
          IMPORMASYON MO
        </h2>
        <div className="[&>div:last-child]:mb-0">{GROUP1.map(renderField)}</div>
      </section>

      <section className="mt-5 rounded-[16px] border border-[color:var(--ib-border)] bg-[rgba(255,255,255,0.03)] p-5">
        <h2 className="mb-4 flex items-center gap-2 text-[13px] font-black uppercase tracking-[0.14em] text-[color:var(--ib-gold)]">
          <MapPin size={16} aria-hidden />
          SAAN IPAPADALA
        </h2>
        <LocationSelect
        id="province"
        label="Probinsya"
        placeholder="Pumili ng probinsya"
        options={provinces}
        valueId={form.provinceId}
        valueName={form.province}
        onSelect={pickProvince}
        onBlurField={() => markTouched("province")}
        loading={locLoading.p}
        disabled={submitting}
        error={errors.province}
        showError={touched.province}
      />
      <LocationSelect
        id="city"
        label="Lungsod / Bayan"
        placeholder={form.provinceId ? "Pumili ng lungsod o bayan" : "Pumili muna ng probinsya"}
        options={districts}
        valueId={form.districtId}
        valueName={form.city}
        onSelect={pickDistrict}
        onBlurField={() => markTouched("city")}
        loading={locLoading.d}
        disabled={submitting || !form.provinceId}
        error={errors.city}
        showError={touched.city}
        emptyText="Walang lungsod na nahanap."
      />
      <LocationSelect
        id="barangay"
        label="Barangay"
        placeholder={form.districtId ? "Pumili ng barangay" : "Pumili muna ng lungsod"}
        options={communes}
        valueId={form.communeId}
        valueName={form.barangay}
        onSelect={pickCommune}
        onBlurField={() => markTouched("barangay")}
        loading={locLoading.c}
        disabled={submitting || !form.districtId}
        error={errors.barangay}
        showError={touched.barangay}
        emptyText="Walang barangay na nahanap."
      />
        {locError && (
          <p role="alert" className="mb-4 text-[13px] font-semibold text-[color:var(--ib-cta)]">{locError}</p>
        )}
        <div className="[&>div:last-child]:mb-0">{GROUP2.map(renderField)}</div>
      </section>

      {submitError && (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-2 rounded-[var(--ib-radius)] px-4 py-3.5"
          style={{
            background: "rgba(255,59,48,0.10)",
            border: "1px solid var(--ib-cta)",
          }}
        >
          <p className="text-[14px] font-bold text-[color:var(--ib-text)]">
            {submitError}
          </p>
          <ContactTrigger className="inline-flex min-h-[44px] w-fit items-center text-[14px] font-bold text-[color:var(--ib-gold)] hover:underline">
            Magtanong sa amin
          </ContactTrigger>
        </div>
      )}

      <CTAButton
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        disabled={submitting}
        aria-busy={submitting}
        className="!mt-5 !min-h-[56px] !rounded-[12px] !px-3 !text-[14px] !tracking-[0.03em] md:!px-5 md:!text-[16px] md:!tracking-[0.06em] focus-visible:!outline-none focus-visible:!ring-2 focus-visible:!ring-[color:var(--ib-gold)] focus-visible:!ring-offset-2 focus-visible:!ring-offset-[color:var(--ib-bg)] active:!scale-[0.98]"
      >
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 size={20} className="motion-safe:animate-spin" aria-hidden />
            Ipinapadala...
          </span>
        ) : (
          "KUMPIRMAHIN ANG ORDER (COD)"
        )}
      </CTAButton>
      {selection.price != null && (
        <p className="mt-2.5 text-center text-[13px] text-[color:var(--ib-muted)]">
          Kabuuan{" "}
          <span className="font-black text-[color:var(--ib-gold)]">{peso(selection.price)}</span> · Bayad
          pagdating ng padala
        </p>
      )}
    </form>
  );
}

export default CheckoutForm;