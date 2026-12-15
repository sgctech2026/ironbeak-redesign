import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { peso } from "@/lib/format";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { TipidBundle, TipidTier } from "@/config/tipid-bundles";
import type { Product, Variant } from "@/types/catalog";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

type Props = {
  bundle: TipidBundle;
  product?: Product | null;
  variants?: Variant[];
  /** Overrides the product's first gallery photo. */
  image?: string | null;
};

export function BundleConfigurator({ bundle, product, variants = [], image: imageOverride }: Props) {
  const defaultIndex = Math.max(
    0,
    bundle.tiers.findIndex((t) => t.highlight),
  );
  const [index, setIndex] = useState(defaultIndex);
  const [pulse, setPulse] = useState(false);
  const { ref, visible } = useReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const el = pillRefs.current[index];
    const track = trackRef.current;
    if (!el || !track) return;
    const PAD = 20;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;
    // center the active pill, then clamp so the edge padding is always preserved
    let left = el.offsetLeft - track.clientWidth / 2 + el.offsetWidth / 2;
    const minForPill = el.offsetLeft + el.offsetWidth + PAD - track.clientWidth;
    const maxForPill = el.offsetLeft - PAD;
    left = Math.min(Math.max(left, minForPill), maxForPill);
    left = Math.min(Math.max(left, 0), maxScroll);
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [index]);

  const tier: TipidTier = bundle.tiers[index] ?? bundle.tiers[0]!;
  const image = imageOverride ?? product?.gallery?.[0] ?? null;

  const variantId = useMemo(
    () => variants.find((v) => v.qty === tier.qty)?.id,
    [variants, tier.qty],
  );

  const select = (i: number) => {
    if (i === index) return;
    setIndex(i);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 210);
  };

  const savings = tier.compareAt != null ? tier.compareAt - tier.price : null;
  const targetSlug = product?.slug ?? bundle.slug;

  const media = (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[24px]"
        style={{ boxShadow: "0 0 80px rgba(255,193,7,0.10)" }}
      />
      <div
        className="overflow-hidden rounded-[20px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      >
        {image ? (
          <img
            src={image}
            alt={bundle.name}
            loading="lazy"
            className="mx-auto aspect-[3/2] w-full object-cover"
          />
        ) : (
          <ImagePlaceholder label={`[${bundle.name} — larawan]`} aspect="square" />
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className=""
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 600ms ease-out, transform 600ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-10 lg:gap-14">
        {media}

        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[color:var(--ib-gold)] md:text-[14px]">
            {bundle.label}
          </p>
          <h3 className="mt-1 text-[22px] font-black uppercase leading-[1.1] tracking-tight text-[color:var(--ib-text)] md:mt-2 md:text-[32px]">
            {bundle.name}
          </h3>

          {/* Selector */}
          <div className="relative mt-3 max-w-full md:mt-6">
            <div
              ref={trackRef}
              className="box-border flex snap-x snap-proximity flex-nowrap gap-2 overflow-x-auto [-webkit-overflow-scrolling:touch] [padding-inline:20px] [scroll-padding-inline:20px] [scrollbar-width:none] md:flex-wrap md:overflow-visible md:[padding-inline:0] md:[scroll-padding-inline:0] [&::-webkit-scrollbar]:hidden"
            >
              {bundle.tiers.map((t, i) => {
                const active = i === index;
                return (
                  <button
                    key={t.qty}
                    ref={(el) => {
                      pillRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={active}
                    className={`min-h-[48px] shrink-0 snap-start whitespace-nowrap rounded-full px-[14px] text-[13px] transition-all duration-200 md:px-5 md:text-[14px] ${
                      active
                        ? "bg-[color:var(--ib-gold)] font-extrabold text-[#0D0D0D]"
                        : "border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] font-semibold text-[color:var(--ib-muted)] hover:border-[color:var(--ib-gold)]"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute right-0 top-0 h-full w-6 md:hidden"
              style={{ background: "linear-gradient(to right, transparent, #141313)" }}
            />
          </div>

          {/* Pricing — fixed height area */}
          <div
            className="mt-3 min-h-[104px] md:mt-6 md:min-h-[144px]"
            style={{
              opacity: pulse ? 0.45 : 1,
              transform: pulse ? "scale(0.98)" : "scale(1)",
              transformOrigin: "left center",
              transition: "opacity 200ms ease-out, transform 200ms ease-out",
            }}
          >
            <div className="h-[24px] md:h-[26px]">
              {tier.highlight && (
                <span className="inline-flex items-center rounded-full bg-[color:var(--ib-gold)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#0D0D0D]">
                  PINAKASULIT
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-2 md:mt-2 md:gap-3">
              <span className="text-[26px] font-black text-[color:var(--ib-gold)] md:text-[34px]">
                {peso(tier.price)}
              </span>
              {tier.compareAt != null && (
                <span className="text-[14px] text-[color:var(--ib-muted)] line-through md:text-[16px]">
                  {peso(tier.compareAt)}
                </span>
              )}
              {savings != null && (
                <span className="rounded-full bg-[rgba(255,193,7,0.12)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[color:var(--ib-gold)]">
                  TIPID {peso(savings)}
                  {bundle.vsSeparate ? " vs hiwalay" : ""}
                </span>
              )}
            </div>
            <p className="mt-1 h-[18px] text-[12px] font-normal text-[color:var(--ib-muted)] md:mt-2 md:text-[13px]">
              {tier.perUnit != null ? `${peso(tier.perUnit)} kada ${bundle.unit}` : ""}
            </p>
          </div>

          <div className="mt-[14px] md:mt-4">
            <Link
              to="/products"
              search={{ product: targetSlug, ...(variantId ? { variant: variantId } : {}) }}
              hash="buy-box"
              className="ib-shimmer inline-flex min-h-[56px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-9 text-[16px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0 md:w-auto"
            >
              <ShoppingCart size={21} strokeWidth={2.5} aria-hidden />
              I-Order ang {tier.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BundleConfigurator;
