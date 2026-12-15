import { createContext, useContext, useState, type ReactNode } from "react";

export type Offer = {
  label: string;
  price: number | null;
  variantId: string | null;
  draft: boolean;
};

type Ctx = { offer: Offer | null; setOffer: (o: Offer | null) => void };

const OfferContext = createContext<Ctx>({ offer: null, setOffer: () => {} });

export function OfferProvider({ children }: { children: ReactNode }) {
  const [offer, setOffer] = useState<Offer | null>(null);
  return (
    <OfferContext.Provider value={{ offer, setOffer }}>
      {children}
    </OfferContext.Provider>
  );
}

export const useOffer = () => useContext(OfferContext);
