import { MessengerShots } from "@/components/shared/MessengerShots";
import { useEffect } from "react";
import { useOffer } from "@/context/OfferContext";
import { ShopBuyBox } from "@/components/shop/ShopBuyBox";
import { ShopProof } from "@/components/shop/ShopProof";
import { ShopCompare } from "@/components/shop/ShopCompare";
import { Benefits } from "@/components/home/Benefits";
import { OutcomeBenefits } from "@/components/home/OutcomeBenefits";
import { ShopGuarantee } from "@/components/shop/ShopGuarantee";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ShopFaq } from "@/components/shop/ShopFaq";
import { FinalCTA } from "@/components/home/FinalCTA";

export function ShopPage() {
  const { setOffer } = useOffer();
  useEffect(() => () => setOffer(null), [setOffer]);

  return (
    <div>
      <ShopBuyBox />
      <ShopProof />
      <Benefits />
      <OutcomeBenefits />
      <ShopCompare />
      <ShopGuarantee />
      <HowItWorks />
      <MessengerShots className="ib-bg-b" />
      <ShopFaq />
      <FinalCTA />
    </div>
  );
}

export default ShopPage;
