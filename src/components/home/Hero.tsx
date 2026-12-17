import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ADVANTAGE_SLUG, ADVANTAGE_VARIANTS } from "@/config/advantage";
import { ChevronRight, Package, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { SHOPEE_RATING } from "@/components/home/Community";
import { HERO_STATS, HERO_SLIDES } from "@/config/draft-content";
import { HeroCoverflow } from "@/components/home/HeroCoverflow";
import { useCatalog } from "@/hooks/useCatalog";
import { peso } from "@/lib/format";

type Ember = {
  id: number;
  size: number;
  left: string;
  top: string;
  color: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
};

const STAT_ICONS = [ShieldCheck, Package, Truck];

export function Hero() {
  const [active, setActive] = useState(0);
  const currentSlide = HERO_SLIDES[active];

  // Lowest single-unit price of the product on the active slide.
  const { products, variants } = useCatalog();
  const slidePrice = (() => {
    if (currentSlide.slug === ADVANTAGE_SLUG) return ADVANTAGE_VARIANTS[0]?.price ?? null;
    const product = products.find((p) => p.slug === currentSlide.slug);
    if (!product) return null;
    const prices = variants
      .filter((v) => v.product_id === product.id && v.qty === 1 && v.price != null)
      .map((v) => v.price as number);
    return prices.length ? Math.min(...prices) : null;
  })();

  // Random values differ between server and client, so build them after mount.
  const [embers, setEmbers] = useState<Ember[]>([]);
  useEffect(() => {
    setEmbers(Array.from({ length: 85 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      color: i % 4 === 0 ? "var(--ib-gold)" : i % 4 === 1 ? "#FF3B30" : i % 4 === 2 ? "#FF8C00" : "#B30D0D",
      duration: `${4 + Math.random() * 8}s`,
      delay: `${Math.random() * -10}s`,
      drift: `${-15 - Math.random() * 30}px`,
      opacity: 0.15 + Math.random() * 0.45
    })));
  }, []);

  return (
    <section className="ib-bg-hero relative w-full overflow-hidden">
      {/* Background Layers: Solid Black Base -> Ember Field */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Ember/Spark Field */}
        <div className="absolute inset-0 overflow-hidden">
          {embers.map((ember) => (
            <div
              key={ember.id}
              className="ib-ember-spark absolute rounded-full"
              style={{
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                left: ember.left,
                top: ember.top,
                backgroundColor: ember.color,
                boxShadow: `0 0 ${ember.size * 3}px ${ember.color}`,
                "--duration": ember.duration,
                "--delay": ember.delay,
                "--ember-drift": ember.drift,
                "--ember-opacity": ember.opacity,
              } as any}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[520px] max-w-[1440px] flex-col items-center gap-6 px-5 py-10 md:min-h-[640px] md:grid md:grid-cols-12 md:items-center md:gap-10 md:px-8 md:pt-12 md:pb-20">
          {/* Mobile order: heading + sub, carousel, size pill, the rest. Desktop: carousel in the right column. */}
          <div className="order-2 relative flex w-full min-w-0 items-center justify-center overflow-x-clip md:order-2 md:col-span-6">
            <div className="relative w-full">
              <HeroCoverflow active={active} setActive={setActive} />
              {/* Phones: size + price float on the bottle photo so they are seen right away */}
              <div className="pointer-events-none absolute -bottom-1 right-0 z-20 flex min-w-[150px] flex-col items-end gap-1 rounded-[14px] border border-white/15 bg-black/55 px-3 py-2 text-right shadow-[0_10px_24px_rgba(0,0,0,0.5)] backdrop-blur-md md:hidden">
                <span className="rounded-[8px] border-2 border-[color:var(--ib-cta)] bg-black/40 px-2.5 py-0.5 text-[12px] font-black italic leading-[1.4] text-white">
                  {currentSlide.volume}
                </span>
                {slidePrice != null && (
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-white">Mula</span>
                    <span className="ib-text-gold text-[26px] font-black italic leading-none">{peso(slidePrice)}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Info block: its parts join the mobile column (display: contents); left column on desktop */}
          <div className="contents text-center md:order-1 md:col-span-6 md:flex md:flex-col md:items-start md:text-left">
            <div className="order-3 hidden md:order-1 md:block">
            <span className="inline-flex items-center rounded-[10px] border-2 border-[color:var(--ib-cta)] bg-black/40 px-3.5 py-0.5 text-[15px] font-black italic leading-[1.5] text-white shadow-[0_0_16px_rgba(255,59,48,0.4)] md:text-[19px]">
              {currentSlide.volume}
            </span>
            </div>

            <div className="order-1 w-full md:order-2">

            {/* Rating line above the heading */}
            <a
              href="#mga-review"
              className="mb-3 inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] md:mb-0 md:mt-4 md:gap-3"
            >
              <span className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-[14px] text-[color:var(--ib-gold)] md:size-[18px]" fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className="text-[13px] text-white md:text-[16px]">
                <span className="text-[17px] font-black text-[color:var(--ib-gold)] md:text-[22px]">{SHOPEE_RATING}</span>
                <span className="font-semibold"> Overall Rating</span>
                <span className="mx-1 text-white/50 md:mx-1.5">·</span>
                <span className="font-semibold">7k+</span>
                <span className="text-[#CFCBC6]"> Ka-IBgan</span>
              </span>
            </a>

            {/* Every slide's heading and text sit in one grid cell (others invisible), so the block is always
                as tall as the longest one and the bottles and price card below never jump between slides. */}
            <div className="relative grid min-h-[76px] md:mt-3 md:min-h-[96px] lg:min-h-[132px]">
              {HERO_SLIDES.map((slide, si) => {
                const Tag = si === active ? "h1" : "p";
                return (
                  <Tag
                    key={si}
                    aria-hidden={si === active ? undefined : true}
                    className={`[grid-area:1/1] self-center text-[36px] font-black uppercase italic leading-[1.02] tracking-tight md:text-[44px] lg:text-[62px] ${si === active ? "" : "invisible"}`}
                  >
                    {slide.headline.split(" — ").map((part, i, arr) => (
                      <span key={i} className={i === 1 ? "ib-text-gold" : "ib-text-steel"}>
                        {part}
                        {/* non-breaking space keeps the dash with the last word, so it never sits alone on a line */}
                        {i < arr.length - 1 ? "\u00a0—" : ""}
                        {i < arr.length - 1 && <br />}
                      </span>
                    ))}
                  </Tag>
                );
              })}
            </div>

            <div className="mt-4 grid min-h-[48px] md:mt-5">
              {HERO_SLIDES.map((slide, si) => (
                <p
                  key={si}
                  aria-hidden={si === active ? undefined : true}
                  className={`[grid-area:1/1] mx-auto max-w-[460px] text-[15px] font-medium leading-[1.5] text-[#E4E1DC] md:mx-0 md:max-w-[520px] md:border-l-[3px] md:border-[color:var(--ib-cta)] md:pl-5 md:text-[18px] lg:text-[19px] ${si === active ? "" : "invisible"}`}
                >
                  {slide.description}
                </p>
              ))}
            </div>
            </div>

            <div className="order-4 -mt-6 w-full md:order-3 md:mt-0">

            {/* Price + COD cue */}
            <div className="mt-6 flex min-h-[48px] flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-start md:gap-x-5">
              {slidePrice != null && (
                <span className="hidden items-baseline gap-3 md:flex">
                  <span className="text-[15px] font-extrabold uppercase tracking-[0.04em] text-white md:text-[17px]">
                    Mula
                  </span>
                  <span className="ib-text-gold text-[40px] font-black italic leading-none md:text-[48px]">
                    {peso(slidePrice)}
                  </span>
                </span>
              )}
              {slidePrice != null && (
                <span aria-hidden className="hidden h-9 w-px bg-[rgba(255,255,255,0.7)] md:block" />
              )}
              <span className="flex items-center gap-2.5">
                <span className="rounded-[6px] bg-[color:var(--ib-red)] px-2 py-0.5 text-[13px] font-extrabold uppercase tracking-[0.04em] text-white md:text-[15px]">
                  COD
                </span>
                <span className="text-[14px] font-medium text-white md:text-[16px]">
                  Bayad pagdating ng padala
                </span>
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:gap-4">
              <Link
                to="/products"
                search={{ product: currentSlide.slug }}
                hash="buy-box"
                className="ib-cta-fx inline-flex min-h-[58px] items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-8 text-[16px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0 lg:px-10 lg:text-[17px]"
              >
                <ShoppingCart size={22} strokeWidth={2.5} aria-hidden />
                I-Order (COD)
              </Link>
              <Link
                to="/products"
                className="group inline-flex min-h-[58px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[color:var(--ib-gold)] px-7 text-[16px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--ib-gold)] transition-colors duration-150 hover:bg-[color:var(--ib-gold)] hover:text-black lg:text-[17px]"
              >
                Tingnan ang Produkto
                <ChevronRight
                  size={22}
                  strokeWidth={3}
                  className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden
                />
              </Link>
            </div>

            <dl className="mt-8 flex items-stretch justify-center md:justify-start">
              {HERO_STATS.map((s, i) => {
                const Icon = STAT_ICONS[i] ?? ShieldCheck;
                return (
                  <div
                    key={s.caption}
                    className={`flex flex-col items-center gap-1.5 px-3 text-center md:flex-row md:gap-3 md:px-5 md:text-left ${
                      i === 0 ? "md:pl-0" : "md:border-l md:border-[rgba(255,255,255,0.28)]"
                    }`}
                  >
                    <Icon
                      strokeWidth={2}
                      className="size-7 shrink-0 text-[color:var(--ib-gold)] md:size-9"
                      aria-hidden
                    />
                    <div className="flex flex-col-reverse">
                      <dt className="mt-1 text-[11px] font-medium uppercase leading-[1.2] tracking-[0.04em] text-white/85 md:text-[13px]">
                        {s.caption}
                      </dt>
                      <dd className="whitespace-nowrap text-[16px] font-black uppercase leading-none tracking-tight text-[color:var(--ib-gold)] md:text-[20px]">
                        {s.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            </div>
          </div>
      </div>
    </section>
  );
}

export default Hero;