import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTAButton } from "@/components/ui/CTAButton";
import { useSettings } from "@/hooks/useSettings";
import { BRAND, LOGO_URL } from "@/config/draft-content";

export function ProductShopInfo() {
  const { settings } = useSettings();
  const logo = settings?.logo_url || LOGO_URL;
  const name = settings?.brand_name || BRAND.name;

  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section className="[padding-top:1.25rem] [padding-bottom:1.25rem] md:[padding-top:1.5rem] md:[padding-bottom:1.5rem]">
        <div className="flex flex-col gap-4 rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-[14px]">
            <span className="flex h-[64px] w-[64px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]">
              <img src={logo} alt={name} className="h-[56px] w-auto object-contain" />
            </span>
            <div className="min-w-0">
              <p className="truncate whitespace-nowrap text-[15px] font-black uppercase text-[color:var(--ib-text)] md:text-[18px]">
                {name}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[color:var(--ib-muted)]">
                <MapPin size={14} className="text-[color:var(--ib-gold)]" />
                [Lokasyon — idadagdag]
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[color:var(--ib-muted)]">
                <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--ib-success)]" />
                Online
              </p>
            </div>
          </div>
          <Link to="/products" preload="intent" className="w-full md:w-auto">
            <CTAButton variant="secondary" size="md" fullWidth className="md:w-auto">
              Tingnan Lahat ng Produkto
            </CTAButton>
          </Link>
        </div>
      </Section>
    </div>
  );
}

export default ProductShopInfo;