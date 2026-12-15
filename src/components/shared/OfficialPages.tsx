import { ExternalLink, Facebook, ShieldCheck, ShoppingBag, Youtube } from "lucide-react";
import { OFFICIAL_FACEBOOK_PAGES, OFFICIAL_SHOPS, type OfficialPage } from "@/config/official-pages";

function PageLink({ page, icon: Icon }: { page: OfficialPage; icon: typeof Facebook }) {
  return (
    <a
      href={page.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full items-center gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[14px] font-semibold text-white/85 transition-colors hover:border-[color:var(--ib-gold)] hover:text-white"
    >
      <Icon size={16} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
      <span className="min-w-0 flex-1 break-words leading-snug">{page.name}</span>
      <ExternalLink size={14} className="shrink-0 text-white/35 group-hover:text-[color:var(--ib-gold)]" aria-hidden />
    </a>
  );
}

/** Every official page and shop. Desktop: Facebook pages fill columns 1–2, the shops column 3. */
export function OfficialPagesList({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-2 sm:grid-cols-2 auto-rows-fr lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-3 ${className}`}>
      {OFFICIAL_FACEBOOK_PAGES.map((p) => (
        <li key={p.url} className="h-full">
          <PageLink page={p} icon={Facebook} />
        </li>
      ))}
      {OFFICIAL_SHOPS.map((p) => (
        <li key={p.url} className="h-full">
          <PageLink page={p} icon={p.kind === "youtube" ? Youtube : ShoppingBag} />
        </li>
      ))}
    </ul>
  );
}

/** "Beware of fakes" card for the Contact and FAQ pages. */
export function OfficialPagesNotice() {
  return (
    <div className="w-full bg-[color:var(--ib-bg)] px-5 py-10 md:px-8 md:py-14">
      <section className="mx-auto max-w-[1000px] rounded-[24px] border border-[rgba(255,193,7,0.3)] bg-white/[0.03] p-5 md:p-8">
        <div className="flex items-start gap-3">
          <ShieldCheck size={28} className="shrink-0 text-[color:var(--ib-gold)]" aria-hidden />
          <div>
            <h2 className="text-[20px] font-black uppercase leading-[1.15] text-white md:text-[26px]">Siguraduhing orig ang hawak mo</h2>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-white/70 md:text-[15px]">
              Ito lang ang mga official page at shop ng Iron Beak Philippines. Puwede kang mag-message sa alinman sa
              kanila. Kung iba ang nagbebenta, siguraduhin muna bago umorder.
            </p>
          </div>
        </div>
        <OfficialPagesList className="mt-5" />
      </section>
    </div>
  );
}
