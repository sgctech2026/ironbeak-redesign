import { Droplet, Utensils } from "lucide-react";

/** Page hero: what the page is for, the two ways the products are given, and a photo of both products in use. */
export function HtuHeader() {
  return (
    <div className="ib-bg-hero relative w-full overflow-hidden">
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-6 px-5 pb-4 pt-8 md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-8 md:pb-8 md:pt-12">
        <div className="text-center md:text-left">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--ib-gold)] md:text-[14px]">
            Gabay sa Paggamit
          </p>
          <h1 className="mt-3 text-[38px] font-black uppercase italic leading-[1] tracking-tight md:text-[56px] lg:text-[64px]">
            <span className="ib-text-steel">Paano</span> <span className="ib-text-gold">Gamitin</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[460px] text-[16px] leading-[1.55] text-white/80 md:mx-0 md:text-[18px]">
            Tatlong hakbang lang bawat produkto. Piliin sa ibaba.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5 md:justify-start">
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-2 text-[13px] font-bold text-white">
              <Utensils size={16} className="text-[color:var(--ib-gold)]" aria-hidden />
              Power On · sa patuka
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-2 text-[13px] font-bold text-white">
              <Droplet size={16} className="text-[color:var(--ib-gold)]" aria-hidden />
              Drops · sa bibig
            </li>
          </ul>
        </div>

        <figure className="ib-htu-photo relative mx-auto w-full max-w-[560px]">
          <span aria-hidden className="ib-cta-halo absolute left-1/2 top-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="relative overflow-hidden rounded-[22px] border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <img
              src="/images/howtouse/sabungero-power-on-drops.webp"
              alt="Sabungerong hawak ang Power On at Iron Beak Gamefowl Drops, may manok sa likod"
              width={1200}
              height={800}
              fetchPriority="high"
              className="aspect-[3/2] w-full object-cover"
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <figcaption className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 md:bottom-4 md:left-4">
              <span className="rounded-full bg-black/65 px-3 py-1 text-[12px] font-bold text-white backdrop-blur-sm">
                <span className="text-[color:var(--ib-gold)]">Power On</span> · araw-araw
              </span>
              <span className="rounded-full bg-black/65 px-3 py-1 text-[12px] font-bold text-white backdrop-blur-sm">
                <span className="text-[color:var(--ib-gold)]">Drops</span> · bago lumaban
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </div>
  );
}

export default HtuHeader;
