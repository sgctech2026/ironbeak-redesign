import { useEffect } from "react";
import { Section } from "@/components/ui/Section";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { FinalCTA } from "@/components/home/FinalCTA";
import { AboutHeader } from "@/components/about/AboutHeader";
import { BrandValues } from "@/components/about/BrandValues";
import { WhyUs } from "@/components/about/WhyUs";
import { AboutProducts } from "@/components/about/AboutProducts";
import { CompanyInfo } from "@/components/about/CompanyInfo";
import { AboutContactCTA } from "@/components/about/AboutContactCTA";
import { useOffer } from "@/context/OfferContext";

export function AboutPage() {
  const { setOffer } = useOffer();
  useEffect(() => { setOffer(null); }, [setOffer]);
  return (
    <>
      <AboutHeader />
      <BrandValues />
      <WhyUs />
      <AboutProducts />
      <CompanyInfo />
      <AboutContactCTA />
      <FinalCTA />
      <div className="w-full bg-[color:var(--ib-bg)]">
        <Section className="!py-6">
          <div className="mx-auto max-w-[760px]">
            <LegalDisclaimer className="mx-auto text-center" />
          </div>
        </Section>
      </div>
    </>
  );
}

export default AboutPage;