import { Facebook, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { useSettings } from "@/hooks/useSettings";
import { CONTACT_FALLBACK } from "@/config/draft-content";

export function ContactChannels() {
  const { settings } = useSettings();

  const messengerHref = settings.contact_messenger || CONTACT_FALLBACK.messengerUrl || null;
  const phoneHref = settings.contact_phone || CONTACT_FALLBACK.phoneHref || null;
  const phoneDisplay = phoneHref ? phoneHref.replace("tel:", "") : CONTACT_FALLBACK.phoneDisplay;
  const messengerEnabled = messengerHref && messengerHref !== "#";

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-4 md:grid-cols-2">
          {/* Messenger */}
          <div className="rounded-[var(--ib-radius)] border-2 border-[color:var(--ib-gold)] bg-[color:var(--ib-bg)] p-6 text-center shadow-[0_0_28px_rgba(255,193,7,0.16)]">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--ib-border)]"
              style={{ background: "var(--ib-surface-2)" }}
            >
              <Facebook size={26} style={{ color: "#1877F2" }} aria-hidden />
            </div>
            <p className="mt-[14px] text-[14px] font-black uppercase tracking-[0.1em] text-[color:var(--ib-gold)]">
              FACEBOOK MESSENGER
            </p>
            <p className="mt-2 text-[16px] text-[color:var(--ib-muted)]">
              Message mo lang kami — dito ang pinakamabilis na sagot.
            </p>
            <div className="mt-[18px]">
              {messengerEnabled ? (
                <a href={messengerHref} target="_blank" rel="noopener noreferrer" className="block">
                  <CTAButton variant="primary" size="lg" fullWidth>
                    <Facebook size={20} aria-hidden className="mr-2 inline-block align-[-4px]" />
                    Message sa Facebook
                  </CTAButton>
                </a>
              ) : (
                <CTAButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                  className="cursor-not-allowed opacity-[0.55]"
                >
                  <Facebook size={20} aria-hidden className="mr-2 inline-block align-[-4px]" />
                  Message sa Facebook
                </CTAButton>
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="rounded-[var(--ib-radius)] border-2 border-[color:var(--ib-gold)] bg-[color:var(--ib-bg)] p-6 text-center shadow-[0_0_28px_rgba(255,193,7,0.16)]">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--ib-border)]"
              style={{ background: "var(--ib-surface-2)" }}
            >
              <Phone size={26} style={{ color: "var(--ib-gold)" }} aria-hidden />
            </div>
            <p className="mt-[14px] text-[14px] font-black uppercase tracking-[0.1em] text-[color:var(--ib-gold)]">
              TAWAG O TEXT
            </p>
            <p className="mt-2 text-[16px] text-[color:var(--ib-muted)]">
              Para sa order at katanungan. Tawag o text lang.
            </p>
            <div className="mt-[18px]">
              {phoneHref ? (
                <a href={phoneHref} className="block">
                  <CTAButton variant="secondary" size="lg" fullWidth>
                    <Phone size={20} aria-hidden className="mr-2 inline-block align-[-4px]" />
                    {phoneDisplay}
                  </CTAButton>
                </a>
              ) : (
                <CTAButton
                  variant="secondary"
                  size="lg"
                  fullWidth
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                  className="cursor-not-allowed opacity-[0.55]"
                >
                  <Phone size={20} aria-hidden className="mr-2 inline-block align-[-4px]" />
                  Numero — idadagdag
                </CTAButton>
              )}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default ContactChannels;