import { Clock, PhoneCall, PackageCheck, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NEXT_STEPS, THANKYOU_COPY } from "@/config/draft-content";
import { DraftBadge } from "@/components/DraftBadge";

const ICONS: Record<string, LucideIcon> = { PhoneCall, PackageCheck, Wallet };

export function NextSteps() {
  return (
    <section className="mt-8 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-6 md:p-7">
      <h2 className="mb-[18px] text-[18px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[22px]">
        Ano ang susunod?
      </h2>
      <ol className="relative flex flex-col gap-[18px] md:gap-5">
        <span
          aria-hidden
          className="pointer-events-none absolute left-[22px] top-[22px] bottom-[22px] w-px"
          style={{ background: "var(--ib-border)", zIndex: 0 }}
        />
        {NEXT_STEPS.map((s) => {
          const Icon = ICONS[s.icon] ?? PhoneCall;
          return (
            <li key={s.title} className="relative z-10 flex items-start gap-[14px]">
              <span
                aria-hidden
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]"
              >
                <Icon size={20} className="text-[color:var(--ib-gold)]" />
              </span>
              <div>
                <h3 className="text-[15px] font-black uppercase tracking-[0.06em] text-[color:var(--ib-gold)] md:text-[16px]">
                  {s.title}
                </h3>
                <p className="mt-1 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">
                  {s.text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex items-center gap-[10px] rounded-[var(--ib-radius)] bg-[color:var(--ib-surface-2)] p-[14px]">
        <Clock size={18} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
        <span className="text-[14px] font-semibold text-[color:var(--ib-text)]">
          {THANKYOU_COPY.callWindow}
        </span>
        {THANKYOU_COPY.callWindowDraft && <DraftBadge />}
      </div>
    </section>
  );
}

export default NextSteps;