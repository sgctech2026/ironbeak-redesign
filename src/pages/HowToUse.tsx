import { useEffect } from "react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { HtuHeader } from "@/components/howtouse/HtuHeader";
import { UsageGuide } from "@/components/howtouse/UsageGuide";
import { StorageWarnings } from "@/components/howtouse/StorageWarnings";
import { UsageFaq } from "@/components/howtouse/UsageFaq";
import { useOffer } from "@/context/OfferContext";

/**
 * 1. Header  2. Product guide (tabs: at a glance, dose, programs, steps, cautions)
 * 3. Storage (shared)  4. Usage questions  5. Order CTA. The disclaimer is in the footer.
 */
export function HowToUsePage() {
  const { setOffer } = useOffer();
  useEffect(() => {
    setOffer(null);
  }, [setOffer]);

  return (
    <>
      <HtuHeader />
      <UsageGuide />
      <StorageWarnings />
      <UsageFaq />
      <FinalCTA />
    </>
  );
}

export default HowToUsePage;
