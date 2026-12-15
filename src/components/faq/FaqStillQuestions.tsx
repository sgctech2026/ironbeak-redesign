import { Link } from "@tanstack/react-router";
import { MessageCircleQuestion } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { useContact } from "@/context/ContactContext";

export function FaqStillQuestions() {
  const { openContact } = useContact();
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <div className="mx-auto max-w-[620px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-7 text-center">
          <MessageCircleQuestion size={32} className="mx-auto text-[color:var(--ib-gold)]" aria-hidden />
          <h2 className="mt-3 text-[20px] font-black uppercase text-[color:var(--ib-text)] md:text-[26px]">
            Wala rito ang tanong mo?
          </h2>
          <p className="mt-[10px] text-[15px] text-[color:var(--ib-muted)] md:text-[16px]">
            Message mo lang kami sa Facebook at sasagutin ka namin.
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-[10px] md:flex-row md:items-center md:gap-3">
            <CTAButton variant="primary" size="md" fullWidth className="md:w-auto" onClick={openContact} aria-haspopup="dialog">
              Magtanong sa Amin
            </CTAButton>
            <Link to="/how-to-use" className="w-full md:w-auto">
              <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">
                Tingnan ang Paggamit
              </CTAButton>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default FaqStillQuestions;