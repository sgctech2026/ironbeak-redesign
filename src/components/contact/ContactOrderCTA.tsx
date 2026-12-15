import { Link } from "@tanstack/react-router";
import { CTAButton } from "@/components/ui/CTAButton";

export function ContactOrderCTA() {
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <div className="mx-auto max-w-[620px] px-5 py-8 text-center md:py-10">
        <h2 className="text-[20px] font-black uppercase text-[color:var(--ib-text)] md:text-[26px]">
          GUSTO MO NANG MAG-ORDER?
        </h2>
        <p className="mt-[10px] text-[15px] text-[color:var(--ib-muted)]">
          Hindi mo kailangang mag-message. Mag-order agad, bayad pagdating.
        </p>
        <div className="mx-auto mt-[18px] max-w-[360px]">
          <Link to="/products">
            <CTAButton variant="primary" size="lg" fullWidth>I-ORDER NA (COD)</CTAButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ContactOrderCTA;