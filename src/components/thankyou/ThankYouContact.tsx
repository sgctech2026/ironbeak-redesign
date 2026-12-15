import { CTAButton } from "@/components/ui/CTAButton";
import { DraftBadge } from "@/components/DraftBadge";
import { CONTACT_FALLBACK } from "@/config/draft-content";
import { useSettings } from "@/hooks/useSettings";

export function ThankYouContact() {
  // Same source as the footer and Contact page: the live setting first.
  const { settings } = useSettings();
  const messengerUrl = settings.contact_messenger || CONTACT_FALLBACK.messengerUrl;
  const disabledMessenger = !messengerUrl || messengerUrl === "#";
  const phoneHref = settings.contact_phone
    ? `tel:${settings.contact_phone.replace(/[^\d+]/g, "")}`
    : CONTACT_FALLBACK.phoneHref;

  return (
    <section className="mt-5 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)] p-5 text-center">
      <h2 className="text-[16px] font-black uppercase text-[color:var(--ib-text)]">
        May tanong sa order mo?
      </h2>
      <p className="mt-2 text-[15px] text-[color:var(--ib-muted)]">
        Message mo lang kami at tutulungan ka namin agad.
      </p>

      <div className="mt-4 flex flex-col items-center justify-center gap-[10px] md:flex-row md:gap-3">
        {disabledMessenger ? (
          <div className="flex w-full items-center justify-center gap-2 md:w-auto">
            <CTAButton
              variant="secondary"
              size="md"
              fullWidth
              aria-disabled
              disabled
              title="Link — idadagdag"
              className="cursor-not-allowed opacity-60 md:w-auto"
            >
              Message sa Facebook
            </CTAButton>
            <DraftBadge />
          </div>
        ) : (
          <a href={messengerUrl} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
            <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">
              Message sa Facebook
            </CTAButton>
          </a>
        )}

        {phoneHref ? (
          <a href={phoneHref} className="w-full md:w-auto">
            <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">
              Tawagan Kami
            </CTAButton>
          </a>
        ) : (
          <p className="inline-flex items-center text-[15px] text-[color:var(--ib-muted)]">
            Tawagan: {CONTACT_FALLBACK.phoneDisplay}
            <DraftBadge />
          </p>
        )}
      </div>
    </section>
  );
}

export default ThankYouContact;