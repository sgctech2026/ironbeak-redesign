import { Link } from "@tanstack/react-router";
import { HelpCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";

export function ContactFaqCTA() {
  return (
    <div className="w-full bg-[color:var(--ib-bg)]">
      <Section>
        <div className="mx-auto max-w-[620px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-6 text-center">
          <HelpCircle size={30} className="mx-auto text-[color:var(--ib-gold)]" aria-hidden />
          <h2 className="mt-3 text-[20px] font-black uppercase text-[color:var(--ib-text)] md:text-[24px]">
            BAKA NASAGOT NA SA FAQ
          </h2>
          <p className="mt-[10px] text-[15px] text-[color:var(--ib-muted)]">
            Marami nang tanong ang nasagot doon — COD, padala, at paggamit.
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-[10px] md:flex-row md:items-center md:gap-3">
            <Link to="/faq" className="w-full md:w-auto">
              <CTAButton variant="primary" size="md" fullWidth className="md:w-auto">Basahin ang FAQ</CTAButton>
            </Link>
            <Link to="/how-to-use" className="w-full md:w-auto">
              <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">Gabay sa Paggamit</CTAButton>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default ContactFaqCTA;