import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, ChevronRight, Droplet, ShoppingCart, Utensils } from "lucide-react";
import { USAGE_GUIDES, type UsageGuide as Guide } from "@/config/usage-guides";
import { HERO_SLIDES } from "@/config/draft-content";
import { PICKER_IMAGES, PRODUKTO_IMAGES } from "@/components/home/ProductPicker";

const BOTTLE: Record<string, string | undefined> = Object.fromEntries(HERO_SLIDES.map((s) => [s.slug, s.img]));

type Slug = Guide["slug"];

/**
 * Product-by-product usage guide. One tab per product (?product=… deep-links).
 * Each tab: three steps, one interactive dose helper, one caution line, order link.
 */
export function UsageGuide() {
  const [slug, setSlug] = useState<Slug>("power-on");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("product");
    if (p && USAGE_GUIDES.some((g) => g.slug === p)) setSlug(p as Slug);
  }, []);

  const select = (s: Slug) => {
    setSlug(s);
    const url = new URL(window.location.href);
    url.searchParams.set("product", s);
    window.history.replaceState(window.history.state, "", url.pathname + url.search);
  };

  const index = Math.max(0, USAGE_GUIDES.findIndex((g) => g.slug === slug));
  const guide = USAGE_GUIDES[index]!;

  return (
    <div id="gabay" className="ib-sec ib-bg-a w-full scroll-mt-[90px]">
      <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-8 md:pb-14 md:pt-8">
        {/* Product tabs: same as the home page picker */}
        <div role="tablist" aria-label="Piliin ang produkto" className="mx-auto grid max-w-[760px] grid-cols-3 gap-2 md:gap-3">
          {USAGE_GUIDES.map((g) => {
            const on = g.slug === guide.slug;
            const img = PRODUKTO_IMAGES[g.slug];
            return (
              <button
                key={g.slug}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="usage-panel"
                onClick={() => select(g.slug)}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-2 rounded-[14px] border px-2 py-2.5 text-center transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)] motion-reduce:transition-none md:flex-row md:gap-3 md:px-4 md:py-3 md:text-left ${
                  on
                    ? "border-[color:var(--ib-cta)] bg-[rgba(255,59,48,0.12)] shadow-[0_0_24px_rgba(255,40,24,0.18)]"
                    : "border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.03)] [@media(hover:hover)]:hover:border-[rgba(255,59,48,0.5)]"
                }`}
              >
                <span className="block size-10 shrink-0 overflow-hidden rounded-[8px] bg-black/40 md:size-11">
                  {img && <img src={img} alt="" className="h-full w-full object-cover" />}
                </span>
                <span
                  className={`text-[12px] font-extrabold uppercase leading-[1.2] tracking-[0.02em] md:text-[14px] ${
                    on ? "text-[color:var(--ib-gold)]" : "text-[#E4E1DC]"
                  }`}
                >
                  {g.tab}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="usage-panel"
          role="tabpanel"
          key={guide.slug}
          className="ib-card mt-5 grid animate-[ib-show_300ms_ease-out] overflow-hidden rounded-[24px] motion-reduce:animate-none md:mt-6 md:grid-cols-[0.75fr_1.25fr]"
        >
          {/* Photo */}
          <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[420px]">
            {guide.slug === "combo" ? (
              /* Portrait photo in a landscape frame: show it whole over a blurred copy of itself. */
              <>
                <img src={PICKER_IMAGES[guide.slug]} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75" />
                <img src={PICKER_IMAGES[guide.slug]} alt={guide.name} className="absolute inset-0 h-full w-full object-contain" />
              </>
            ) : (
              <img
                src={PICKER_IMAGES[guide.slug] ?? PRODUKTO_IMAGES[guide.slug]}
                alt={guide.name}
                className="absolute inset-0 h-full w-full object-cover object-[center_60%] md:object-center"
              />
            )}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden md:block"
              style={{ background: "linear-gradient(90deg, transparent 70%, rgba(16,15,15,0.85) 100%)" }}
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[12px] font-extrabold uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              {guide.slug === "power-on" ? <Utensils size={13} aria-hidden /> : <Droplet size={13} aria-hidden />}
              {guide.method}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center px-4 pb-5 pt-4 md:px-8 md:py-7 lg:px-10">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[13px] md:tracking-[0.12em]">
              Paano Gamitin
            </p>
            <h2 className="mt-1 text-[26px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[32px] lg:text-[34px]">
              {guide.name}
            </h2>

            {/* Steps */}
            <ol className="mt-3 space-y-2 md:mt-4">
              {guide.steps.map((st, i) => (
                <li key={st.title} className="flex items-start gap-3">
                  <span className="ib-step-badge mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-black italic text-black">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-[1.45] text-[#D6D2CD] md:text-[16px]">
                    <span className="font-extrabold uppercase text-white">{st.title}</span> · {st.text}
                  </span>
                </li>
              ))}
            </ol>

            {/* Dose helper */}
            <div className="mt-4 border-t border-white/10 pt-4">
              {guide.slug === "power-on" && <PowerOnHelper />}
              {guide.slug === "gamefowl-drops" && <DropsHelper />}
              {guide.slug === "combo" && <ComboHelper onOpen={select} />}
            </div>

            <p className="mt-4 flex items-start gap-2 text-[13px] text-white/65 md:text-[14px]">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[color:var(--ib-cta)]" aria-hidden />
              {guide.caution}
            </p>

            {/* Same buttons as the home card */}
            <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 sm:flex sm:gap-3">
              <Link
                to="/products"
                search={{ product: guide.slug }}
                hash="buy-box"
                preload="intent"
                className="ib-shimmer inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[color:var(--ib-cta)] px-5 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0 md:gap-3 md:px-8 md:text-[16px]"
              >
                <ShoppingCart size={21} strokeWidth={2.5} aria-hidden />
                I-Order (COD)
              </Link>
              <Link
                to="/products"
                search={{ product: guide.slug }}
                hash="buy-box"
                preload="intent"
                className="group inline-flex min-h-[52px] items-center justify-center gap-1 whitespace-nowrap rounded-full border-2 border-[rgba(255,255,255,0.25)] px-4 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)] md:gap-2 md:px-7 md:text-[15px]"
              >
                Detalye
                <ChevronRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ----------------------------------------------------------------------- */

function Choice<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; text: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-white/12 p-1">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`min-h-[38px] whitespace-nowrap rounded-full px-3.5 text-[13px] font-bold transition-colors ${
              on ? "bg-white text-black" : "text-white/70 hover:text-white"
            }`}
          >
            {o.text}
          </button>
        );
      })}
    </div>
  );
}

function Drops({ count, tone = "gold" }: { count: number; tone?: "gold" | "red" }) {
  return (
    <span key={count} className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Droplet
          key={i}
          size={16}
          className={`ib-pop ${tone === "red" ? "text-[color:var(--ib-cta)]" : "text-[color:var(--ib-gold)]"}`}
          fill="currentColor"
          strokeWidth={1.5}
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </span>
  );
}

/** Day 1 and every 7th day always show; the rest only where there is room. */
function dayLabelClass(days: number, i: number) {
  if (i === 0 || (i + 1) % 7 === 0 || days === 7) return "";
  return days === 14 ? "invisible sm:visible" : "invisible lg:visible";
}

function HelperHead({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[color:var(--ib-gold)]">{children}</p>;
}

function PowerOnHelper() {
  const [feeds, setFeeds] = useState(2);
  return (
    <>
      <HelperHead>Ilang beses kang nagpapatuka araw-araw?</HelperHead>
      <div className="mt-3">
        <Choice label="Pakain bawat araw" value={feeds} onChange={setFeeds} options={[1, 2, 3].map((n) => ({ value: n, text: `${n} beses` }))} />
      </div>
      <div className="mt-3 rounded-[16px] border border-[rgba(255,193,7,0.25)] bg-[rgba(255,193,7,0.06)] px-4 py-3">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/55">Kailangan bawat manok, araw-araw</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p key={feeds} className="ib-pop whitespace-nowrap text-[32px] font-black italic leading-none text-white md:text-[40px]">
            {feeds} <span className="text-[color:var(--ib-gold)]">kutsarita</span>
          </p>
          <span key={`s${feeds}`} className="ib-pop flex gap-1.5" aria-hidden>
            {Array.from({ length: feeds }).map((_, i) => (
              <span key={i} className="ib-spoon" />
            ))}
          </span>
        </div>
        <p className="mt-2 text-[14px] text-white/65">{feeds * 5} mL · 1 kutsarita sa bawat pakain</p>
      </div>
    </>
  );
}

function ComboHelper({ onOpen }: { onOpen: (s: Slug) => void }) {
  const items = [
    { slug: "power-on" as const, name: "Power On", when: "Araw-araw", how: "1 kutsarita sa patuka, bawat pakain" },
    { slug: "gamefowl-drops" as const, name: "Iron Beak Drops", when: "Bago ang laban", how: "3–5 patak sa bibig; 5 patak sa pointing" },
  ];
  return (
    <>
      <HelperHead>Dalawang produkto, magkaibang paraan</HelperHead>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it.slug}>
            <button
              type="button"
              onClick={() => onOpen(it.slug)}
              className="group flex w-full items-center gap-4 rounded-[16px] border border-white/10 bg-white/[0.03] p-3.5 text-left transition-colors hover:border-[color:var(--ib-gold)]"
            >
              {BOTTLE[it.slug] && <img src={BOTTLE[it.slug]} alt="" aria-hidden className="h-16 w-12 shrink-0 object-contain" />}
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--ib-gold)]">{it.when}</span>
                <span className="block text-[17px] font-black text-white">{it.name}</span>
                <span className="block text-[14px] text-white/65">{it.how}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--ib-gold)]" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function DropsHelper() {
  const [heavy, setHeavy] = useState(false);
  const [days, setDays] = useState<7 | 14 | 21>(7);
  const daily = heavy ? 5 : 3;

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:gap-6">
        <div>
          <HelperHead>Timbang ng manok</HelperHead>
          <div className="mt-3">
            <Choice
              label="Timbang ng manok"
              value={heavy ? "h" : "l"}
              onChange={(v) => setHeavy(v === "h")}
              options={[
                { value: "l", text: "1.7 kg pababa" },
                { value: "h", text: "1.8 kg pataas" },
              ]}
            />
          </div>
        </div>
        <div>
          <HelperHead>Ilang araw bago ang laban?</HelperHead>
          <div className="mt-3">
            <Choice label="Ilang araw bago ang laban" value={days} onChange={setDays} options={[7, 14, 21].map((d) => ({ value: d as 7 | 14 | 21, text: `${d} araw` }))} />
          </div>
        </div>
      </div>

      {/* Calendar strip: one block per day, the last one is fight day */}
      <div key={days} className="mt-4" aria-hidden>
        <div className="flex gap-[3px]">
          {Array.from({ length: days }).map((_, i) => {
            const fight = i === days - 1;
            return (
              <span key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <span
                  className={`ib-day h-2.5 w-full rounded-full ${fight ? "bg-[color:var(--ib-cta)]" : "bg-[color:var(--ib-gold)]"}`}
                  style={{ animationDelay: `${i * (360 / days)}ms` }}
                />
                {fight ? (
                  <span className="text-[10px] font-black uppercase tracking-[0.04em] text-[color:var(--ib-cta)] md:text-[11px]">Laban</span>
                ) : (
                  <span
                    className={`text-[10px] font-bold text-white/45 md:text-[11px] ${dayLabelClass(days, i)}`}
                  >
                    {i + 1}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div>
          <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-white/50">Araw 1–{days - 1} · Conditioning</dt>
          <dd className="mt-1 flex items-center gap-2 whitespace-nowrap text-[16px] font-extrabold text-white md:text-[18px]">
            {daily} patak araw-araw <Drops count={daily} />
          </dd>
        </div>
        <div>
          <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-[color:var(--ib-cta)]">Araw ng laban · Pointing</dt>
          <dd className="mt-1 flex flex-row-reverse items-center justify-end gap-2 whitespace-nowrap text-[16px] font-extrabold text-white md:text-[18px]">
            <Drops count={5} tone="red" /> 5 patak
          </dd>
          <dd className="mt-0.5 text-[13px] font-bold text-white/75 md:text-[14px]">30 minuto bago lumaban</dd>
        </div>
      </dl>
      <p className="mt-3 text-[13px] text-white/55">Maintenance kahit walang laban: {heavy ? 3 : 2} patak araw-araw.</p>
    </>
  );
}

export default UsageGuide;
