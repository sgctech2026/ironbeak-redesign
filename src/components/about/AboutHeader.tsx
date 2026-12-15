import { ABOUT, BRAND, LOGO_URL } from "@/config/draft-content";
import { DraftBadge } from "@/components/DraftBadge";

export function AboutHeader() {
  return (
    <div
      className="relative w-full"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(179,13,13,0.25), transparent 70%), var(--ib-bg)",
      }}
    >
      <div className="mx-auto max-w-[760px] px-5 pb-12 pt-12 text-center md:px-8 md:pb-[72px] md:pt-16">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--ib-gold)] md:text-[14px]">
          {ABOUT.eyebrow}
        </p>
        <img
          src={LOGO_URL}
          alt="Iron Beak Philippines"
          className="mx-auto mt-6 h-auto max-h-[104px] w-auto max-w-[min(86vw,360px)] object-contain"
          loading="eager"
          decoding="async"
        />
        <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[color:var(--ib-muted)] md:text-[19px]">
          {ABOUT.intro}
          {ABOUT.introDraft && <DraftBadge />}
        </p>
        <p className="mt-5 text-[15px] font-extrabold uppercase tracking-[0.1em] text-[color:var(--ib-gold)] md:text-[17px]">
          {BRAND.tagline}
        </p>
      </div>
    </div>
  );
}

export default AboutHeader;