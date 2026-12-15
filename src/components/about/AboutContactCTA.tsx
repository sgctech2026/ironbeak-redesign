import { Link } from "@tanstack/react-router";
import { MessageCircleQuestion } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { useContact } from "@/context/ContactContext";

export function AboutContactCTA() {
  const { openContact } = useContact();
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <div className="mx-auto max-w-[620px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-7 text-center">
          <MessageCircleQuestion size={32} className="mx-auto text-[color:var(--ib-gold)]" aria-hidden />
          <h2 className="mt-[14px] text-[20px] font-black uppercase text-[color:var(--ib-text)] md:text-[26px]">
            MAY TANONG KA BA?
          </h2>
          <p className="mt-[10px] text-[15px] text-[color:var(--ib-muted)] md:text-[16px]">
            Message mo lang kami. Tutulungan ka namin sa alaga mo.
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-[10px] md:flex-row md:items-center md:gap-3">
            <CTAButton variant="primary" size="md" fullWidth className="md:w-auto" onClick={openContact} aria-haspopup="dialog">
              Makipag-ugnayan
            </CTAButton>
            <Link to="/" hash="faq" className="w-full md:w-auto">
              <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">Basahin ang FAQ</CTAButton>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default AboutContactCTA;