import { useEffect } from "react";
import { ContactHeader } from "@/components/contact/ContactHeader";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactOrderCTA } from "@/components/contact/ContactOrderCTA";
import { useOffer } from "@/context/OfferContext";

export function ContactPage() {
  const { setOffer } = useOffer();
  useEffect(() => { setOffer(null); }, [setOffer]);
  return (
    <>
      <ContactHeader />
      <ContactChannels />
      <ContactOrderCTA />
    </>
  );
}

export default ContactPage;