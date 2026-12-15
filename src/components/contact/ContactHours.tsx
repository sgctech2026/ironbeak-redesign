import { Clock } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { DraftBadge } from "@/components/DraftBadge";
import { CONTACT_HOURS } from "@/config/draft-content";

export function ContactHours() {
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <div className="mx-auto flex max-w-[560px] items-center justify-center gap-3 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-5">
          <Clock size={22} className="text-[color:var(--ib-gold)]" aria-hidden />
          <p className="text-[15px] font-semibold text-[color:var(--ib-text)] md:text-[16px]">
            {CONTACT_HOURS.text}
            {CONTACT_HOURS.draft && <DraftBadge />}
          </p>
        </div>
      </Section>
    </div>
  );
}

export default ContactHours;