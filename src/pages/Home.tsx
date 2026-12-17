import { YouTubeStory } from "@/components/home/YouTubeStory";
import { MessengerShots } from "@/components/shared/MessengerShots";
import { OfficialPagesNotice } from "@/components/shared/OfficialPages";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProblemSolution } from "@/components/home/ProblemSolution";
import { ProductPicker } from "@/components/home/ProductPicker";
import { PromoBanner } from "@/components/home/PromoBanner";
import { PromoPopup } from "@/components/home/PromoPopup";
import { Benefits } from "@/components/home/Benefits";
import { TribeInvite } from "@/components/home/TribeInvite";
import { OutcomeBenefits } from "@/components/home/OutcomeBenefits";
import { Community } from "@/components/home/Community";
import { HowItWorks } from "@/components/home/HowItWorks";
import { HomeFaq } from "@/components/home/HomeFaq";
import { FinalCTA } from "@/components/home/FinalCTA";

/**
 * Order follows the buyer's decision: hook -> proof -> recognise the problem ->
 * see products and price -> believe (ingredients,
 * reviews) -> lose the COD fear (steps, FAQ) -> order.
 * Section backgrounds alternate A/B so neighbours never match.
 */
export function HomePage() {
  return (
    <>
      <PromoPopup />
      <Hero />
      <TrustStrip />
      <ProblemSolution />
      <PromoBanner />
      <YouTubeStory />
      <ProductPicker />
      <Benefits />
      {/* Phones skip this recap of the benefits to keep the page short */}
      <OutcomeBenefits className="ib-bg-a hidden md:block" />
      <Community />
      <MessengerShots className="bg-[color:var(--ib-bg)]" layout="grid" />
      <TribeInvite />
      <HowItWorks />
      <HomeFaq />
      <OfficialPagesNotice />
      <FinalCTA />
      {/* The legal disclaimer lives in the footer's bottom bar. */}
    </>
  );
}

export default HomePage;
