import { Link } from "@tanstack/react-router";
import { Facebook, Phone, PhoneCall, Truck, Wallet, type LucideIcon } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { CONTACT_FALLBACK } from "@/config/draft-content";
import { OfficialPagesList } from "@/components/shared/OfficialPages";
import { Logo } from "./Logo";
import { ContactTrigger } from "@/context/ContactContext";

type FooterLink = { to: string; label: string; params?: Record<string, string>; search?: Record<string, string>; hash?: string; contact?: boolean };

const SHOP: FooterLink[] = [
  { to: "/products", label: "Lahat ng Produkto" },
  { to: "/products", search: { product: "gamefowl-drops" }, label: "Iron Beak Drops" },
  { to: "/products", search: { product: "power-on" }, label: "Power On" },
  { to: "/products", search: { product: "combo" }, label: "Combo" },
];

const HELP: FooterLink[] = [
  { to: "/how-to-use", label: "Paano Gamitin" },
  { to: "/", hash: "faq", label: "FAQs" },
  { to: "", label: "Contact", contact: true },
];

const ORDER_POINTS: { icon: LucideIcon; label: string }[] = [
  { icon: Truck, label: "COD Nationwide" },
  { icon: Wallet, label: "Bayad pagdating" },
  { icon: PhoneCall, label: "Tatawagan ka muna" },
];

const HEADING = "text-[12px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)]";
const LINK =
  "inline-flex min-h-[30px] items-center text-[14px] text-white/70 transition-colors duration-150 outline-none hover:text-white focus-visible:text-white focus-visible:underline md:min-h-0";

function LinkList({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={HEADING}>{title}</h2>
      <ul className="mt-3 space-y-0.5 md:mt-4 md:space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            {l.contact ? (
              <ContactTrigger className={LINK}>{l.label}</ContactTrigger>
            ) : (
              <Link to={l.to} params={l.params as never} search={l.search as never} hash={l.hash} className={LINK}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();
  const messenger = settings.contact_messenger;
  const phone = settings.contact_phone || CONTACT_FALLBACK.phoneDisplay;
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null;

  return (
    <footer className="relative border-t border-white/10 bg-[#080808] pb-[88px] md:pb-0">
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-6 md:px-8 md:pt-14 md:pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Logo height={44} eager={false} />
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.6] text-white/70">
              {settings.tagline || "Para sa tapang na hindi bumibitaw."} Made in Thailand, ginawa para sa gamefowl.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {messenger ? (
                <a
                  href={messenger}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Iron Beak sa Facebook"
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
                >
                  <Facebook size={18} aria-hidden />
                </a>
              ) : (
                <ContactTrigger
                  label="Makipag-ugnayan sa amin"
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
                >
                  <Facebook size={18} aria-hidden />
                </ContactTrigger>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  aria-label={`Tawagan kami sa ${phone}`}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
                >
                  <Phone size={17} aria-hidden />
                </a>
              )}
            </div>
          </div>

          <LinkList title="Mamili" links={SHOP} />
          <LinkList title="Tulong" links={HELP} />

          {/* Ordering */}
          <div className="col-span-2 md:col-span-1">
            <h2 className={HEADING}>Mag-order</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2.5">
              {ORDER_POINTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-[14px] text-white/70">
                  <Icon size={16} strokeWidth={2.25} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
            {phoneHref && (
              <a href={phoneHref} className="mt-3 inline-block text-[15px] md:mt-4 font-bold text-white transition-colors hover:text-[color:var(--ib-gold)]">
                {phone}
              </a>
            )}
          </div>
        </div>

        {/* Official pages */}
        <div className="mt-8 border-t border-white/10 pt-6 md:mt-10">
          <h2 className={HEADING}>Official pages ng Iron Beak</h2>
          <OfficialPagesList className="mt-4" />
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] leading-[1.6] text-white/45 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="shrink-0">© {year} Iron Beak Philippines. All rights reserved.</p>
          <p className="md:text-right">
            {settings.legal_disclaimer ||
              "Para sa hayop lamang. Ang produktong ito ay pandagdag-sustansya at hindi gamot. Ang resulta ay maaaring mag-iba."}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
