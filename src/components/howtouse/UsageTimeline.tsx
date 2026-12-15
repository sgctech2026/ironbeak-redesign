import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { USAGE_TIMELINE } from "@/config/draft-content";

export function UsageTimeline() {
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <div
          className="rounded-[20px] p-6 md:p-8"
          style={{
            background: "linear-gradient(180deg, #151515, #0D0D0D)",
            border: "1px solid rgba(255,193,7,0.15)",
            boxShadow: "0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,193,7,0.06)",
          }}
        >
          <SectionHeading eyebrow="TIMELINE" title="Kailan Gamitin" />
          <ol className="relative mx-auto mt-8 max-w-[720px] md:mt-10">
            {USAGE_TIMELINE.map((t, i) => {
              const isLast = i === USAGE_TIMELINE.length - 1;
              return (
                <li key={t.phase} className="relative flex items-start gap-4 pb-5">
                  <div className="relative flex flex-col items-center">
                    <span
                      aria-hidden
                      className="mt-[6px] h-4 w-4 shrink-0 rounded-full"
                      style={{ background: "var(--ib-gold)" }}
                    />
                    {!isLast && (
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-[22px] h-full w-[2px] -translate-x-1/2"
                        style={{ background: "var(--ib-border)" }}
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-[15px] font-black uppercase tracking-[0.06em] text-[color:var(--ib-gold)] md:text-[16px]">
                      {t.phase}
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                      {t.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>
    </div>
  );
}

export default UsageTimeline;