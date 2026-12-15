import { useEffect, useRef, useState } from "react";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { ThankYouHeader } from "@/components/thankyou/ThankYouHeader";
import { NextSteps } from "@/components/thankyou/NextSteps";
import { OrderRecap } from "@/components/thankyou/OrderRecap";
import { ThankYouContact } from "@/components/thankyou/ThankYouContact";
import { ThankYouCrossSell } from "@/components/thankyou/ThankYouCrossSell";
import { ThankYouEmpty } from "@/components/thankyou/ThankYouEmpty";
import { readLastOrder, type OrderPayload } from "@/lib/order";

export function ThankYouPage() {
  const [state, setState] = useState<{ ready: boolean; payload: OrderPayload | null }>({
    ready: false,
    payload: null,
  });
  const h1Ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const payload = readLastOrder();
    setState({ ready: true, payload });
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    if (state.ready && h1Ref.current) {
      h1Ref.current.focus({ preventScroll: true });
    }
  }, [state.ready]);

  if (!state.ready) {
    return <div className="min-h-[60vh]" aria-hidden />;
  }

  const { payload } = state;

  return (
    <div style={{ background: "var(--ib-bg)" }}>
      <div className="mx-auto max-w-[720px] px-5 pb-14 pt-8 md:px-8 md:pb-20 md:pt-14">
        {payload ? (
          <>
            <span className="sr-only" aria-live="polite">
              {payload.ref ? `Natanggap ang order mo. Reference ${payload.ref}.` : "Natanggap ang order mo."}
            </span>
            <ThankYouHeader refValue={payload.ref} h1Ref={h1Ref} />
            <NextSteps />
            <OrderRecap payload={payload} />
            <ThankYouContact />
            <ThankYouCrossSell payload={payload} />
            <div className="mt-8 flex justify-center">
              <LegalDisclaimer className="text-center" />
            </div>
          </>
        ) : (
          <ThankYouEmpty h1Ref={h1Ref} />
        )}
      </div>
    </div>
  );
}

export default ThankYouPage;