import { ExternalLink, Facebook, ShieldCheck, ShoppingBag, ShoppingCart } from "lucide-react";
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
          <PageLink page={p} icon={ShoppingBag} />
        </li>
      ))}
    </ul>
  );
}

/* Brand marks for the shop links (logos of the platforms the links open). */
function ShopeeMark() {
  return (
    <span className="flex size-12 items-center justify-center rounded-[12px] bg-[#EE4D2D] text-white md:size-[52px]">
      <ShoppingBag size={28} strokeWidth={2} aria-hidden />
    </span>
  );
}

function TikTokMark() {
  return (
    <span className="flex size-12 items-center justify-center rounded-[12px] bg-black md:size-[52px]">
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
        <path
          fill="#25F4EE"
          transform="translate(-0.8 -0.6)"
          d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
        />
        <path
          fill="#FE2C55"
          transform="translate(0.8 0.6)"
          d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
        />
        <path
          fill="#fff"
          d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
        />
      </svg>
    </span>
  );
}

/** `mark` is optional: the Facebook links skip it (the panel badge already says Facebook). */
function NoticeLink({ page, mark }: { page: OfficialPage; mark?: React.ReactNode }) {
  return (
    <a
      href={page.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full items-center gap-3 rounded-[16px] border border-[rgba(230,60,50,0.45)] bg-[linear-gradient(135deg,rgba(70,12,10,0.75)_0%,rgba(28,8,8,0.85)_100%)] px-3 py-3 transition-[border-color,transform] duration-200 md:gap-4 md:px-4 ${mark ? "" : "min-h-[60px] px-4 md:min-h-[64px] md:px-5"} [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[color:var(--ib-gold)]`}
    >
      {mark ? (
        <>
          <span className="shrink-0">{mark}</span>
          <span aria-hidden className="h-10 w-px shrink-0 bg-white/20" />
        </>
      ) : null}
      <span className="min-w-0 flex-1 text-[15px] font-extrabold leading-[1.25] text-white [overflow-wrap:anywhere] md:text-[17px]">
        {page.name.includes(": ") ? (
          <>
            <span className="block">{page.name.split(": ")[0]}:</span>
            <span className="block">{page.name.split(": ").slice(1).join(": ")}</span>
          </>
        ) : (
          page.name
        )}
      </span>
      <ExternalLink
        size={20}
        strokeWidth={2}
        className="shrink-0 text-white/80 transition-colors group-hover:text-[color:var(--ib-gold)]"
        aria-hidden
      />
    </a>
  );
}

/** A gold-bordered panel whose label pill sits on its top edge. */
function NoticeGroup({
  label,
  badge,
  className = "",
  children,
}: {
  label: string;
  badge: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative rounded-[22px] border border-[rgba(255,193,7,0.45)] px-3 pb-4 pt-10 md:px-4 md:pb-5 md:pt-12 ${className}`}>
      <div className="absolute -top-6 left-4 flex items-center md:left-6">
        <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-[#1877F2] shadow-[0_6px_18px_rgba(0,0,0,0.45)] md:size-14">
          {badge}
        </span>
        <span className="-ml-5 rounded-r-full rounded-l-[6px] bg-[linear-gradient(180deg,#ffe070_0%,#ffc107_55%,#f0a000_100%)] whitespace-nowrap py-2 pl-7 pr-5 text-[13px] font-black uppercase italic tracking-[0.01em] text-[#2a1600] md:py-2.5 md:pl-9 md:pr-8 md:text-[20px]">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

/** "Beware of fakes" section on the home page: Facebook pages and shops in two labelled panels. */
export function OfficialPagesNotice() {
  return (
    <div className="ib-bg-red w-full px-4 py-12 md:px-8 md:py-16">
      <section className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:gap-7 md:text-left">
          <ShieldCheck size={64} strokeWidth={1.75} className="shrink-0 text-[color:var(--ib-gold)] md:mt-1" aria-hidden />
          <span aria-hidden className="hidden w-px self-stretch bg-white/20 md:block" />
          <div>
            <h2 className="text-[24px] font-black uppercase leading-[1.05] tracking-tight md:text-[32px] lg:text-[36px] xl:text-[40px]">
              <span className="text-white">Siguraduhing orig </span>
              <span className="text-white">ang hawak mo</span>
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.55] text-white/85 md:text-[19px]">
              Ito ang mga official page at shop ng Iron Beak Philippines. Maaari kang mag-message sa alinman sa mga
              ito para siguradong original at dekalidad ang produkto.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.2fr)] lg:gap-6">
          <NoticeGroup
            label="Official Facebook Pages"
            badge={<span className="text-[30px] font-black leading-none text-white md:text-[34px]">f</span>}
          >
            <ul className="grid auto-rows-fr gap-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
              {OFFICIAL_FACEBOOK_PAGES.map((p) => (
                <li key={p.url} className="h-full">
                  <NoticeLink page={p} />
                </li>
              ))}
            </ul>
          </NoticeGroup>
          <NoticeGroup
            label="Official Shops"
            badge={<ShoppingCart size={24} strokeWidth={2.5} className="text-[#1a1000]" aria-hidden />}
            className="[&>div>span:first-child]:bg-[linear-gradient(180deg,#ffe070_0%,#ffc107_55%,#f0a000_100%)]"
          >
            <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:h-[calc(100%-0.5rem)] lg:grid-cols-1 lg:content-center lg:gap-6">
              {OFFICIAL_SHOPS.map((p) => (
                <li key={p.url} className="h-full">
                  <NoticeLink page={p} mark={/shopee/i.test(p.name) ? <ShopeeMark /> : <TikTokMark />} />
                </li>
              ))}
            </ul>
          </NoticeGroup>
        </div>
      </section>
    </div>
  );
}
