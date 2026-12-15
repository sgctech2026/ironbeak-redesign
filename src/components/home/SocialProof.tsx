import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { useTestimonials } from "@/hooks/useTestimonials";

export function SocialProof() {
  const { testimonials, loading, error } = useTestimonials();

  // Quietly hide the whole section on error — never show a broken homepage block.
  if (error) return null;

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <SectionHeading
          eyebrow="COMMUNITY"
          title="MULA SA MGA SABUNGERONG PILIPINO"
          subtitle="4.9★ · 335 review sa Shopee (mula sa aming Shopee store)."
        />

        <div className="mt-10 grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <ImagePlaceholder key={i} label="[Litrato — idadagdag]" aspect="square" />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5"
                >
                  <div className="animate-pulse motion-reduce:animate-none">
                    <div className="h-4 w-full rounded bg-[color:var(--ib-surface2)]" />
                    <div className="mt-2 h-4 w-4/5 rounded bg-[color:var(--ib-surface2)]" />
                    <div className="mt-4 h-4 w-1/3 rounded bg-[color:var(--ib-surface2)]" />
                    <div className="mt-2 h-3 w-1/2 rounded bg-[color:var(--ib-surface2)]" />
                  </div>
                </div>
              ))
            : testimonials.length === 0
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex min-h-[140px] items-center justify-center rounded-[var(--ib-radius)] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5 text-center text-[14px] text-[color:var(--ib-muted)]"
                  >
                    [Testimonial — idadagdag]
                  </div>
                ))
              : testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-5"
                  >
                    <p className="text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                      &ldquo;{t.body}&rdquo;
                    </p>
                    <p className="mt-3 text-[14px] font-extrabold text-[color:var(--ib-gold)]">
                      {t.author ?? "Verified Buyer"}
                    </p>
                    {(t.location || t.variation) && (
                      <p className="mt-1 text-[13px] text-[color:var(--ib-muted)]">
                        {[t.location, t.variation].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                ))}
        </div>

        {!loading && testimonials.length === 0 && (
          <p className="mt-5 text-center text-[14px] text-[color:var(--ib-muted)]">
            Nagsisimula pa lang kami mangolekta ng litrato at testimonya mula sa mga customer.
          </p>
        )}
      </Section>
    </div>
  );
}

export default SocialProof;
