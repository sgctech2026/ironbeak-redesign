import { Link } from "@tanstack/react-router";
import { SearchX } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { ContactTrigger } from "@/context/ContactContext";

export function ThankYouEmpty({ h1Ref }: { h1Ref: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <div className="mx-auto max-w-[520px] px-5 py-12 text-center">
      <div
        aria-hidden
        className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)]"
      >
        <SearchX size={32} className="text-[color:var(--ib-muted)]" />
      </div>
      <h1
        ref={h1Ref}
        tabIndex={-1}
        className="mt-5 text-[26px] font-black uppercase text-[color:var(--ib-text)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] md:text-[36px]"
      >
        Walang nakitang order
      </h1>
      <p className="mt-[14px] text-[16px] leading-[1.6] text-[color:var(--ib-muted)]">
        Baka na-refresh mo na ang page o hindi pa nakumpleto ang order. Kung nakapag-order ka na,
        huwag mag-alala — tatawagan ka pa rin namin.
      </p>
      <div className="mt-6 flex flex-col gap-[10px]">
        <Link to="/products">
          <CTAButton variant="primary" size="lg" fullWidth>Mag-Order Ulit</CTAButton>
        </Link>
        <Link to="/">
          <CTAButton variant="ghost" size="md" fullWidth>Balik sa Home</CTAButton>
        </Link>
      </div>
      <p className="mt-4 text-[14px] text-[color:var(--ib-muted)]">
        May tanong?{" "}
        <ContactTrigger className="underline hover:text-[color:var(--ib-gold)]">
          Magtanong sa amin.
        </ContactTrigger>
      </p>
      <div className="mt-8 flex justify-center">
        <LegalDisclaimer className="text-center" />
      </div>
    </div>
  );
}

export default ThankYouEmpty;