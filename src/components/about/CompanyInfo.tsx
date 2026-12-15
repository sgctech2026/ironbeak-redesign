import { Section } from "@/components/ui/Section";
import { DraftBadge } from "@/components/DraftBadge";
import { ABOUT, BRAND } from "@/config/draft-content";

type Row = { label: string; value: React.ReactNode; draft?: boolean };

export function CompanyInfo() {
  const rows: Row[] = [
    { label: "Brand", value: BRAND.name },
    { label: "Pinagmulan ng produkto", value: BRAND.origin },
    {
      label: "Taon ng pagsisimula",
      value: ABOUT.foundedYear ?? <span className="text-[color:var(--ib-muted)]">[Idadagdag]</span>,
      draft: ABOUT.foundedYear == null,
    },
    {
      label: "Address",
      value: ABOUT.officeAddress ?? <span className="text-[color:var(--ib-muted)]">[Idadagdag]</span>,
      draft: ABOUT.officeAddress == null,
    },
    { label: "Paraan ng bayad", value: "Cash on Delivery (COD) lang" },
  ];
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <div className="mx-auto max-w-[620px] rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-6">
          <h2 className="text-center text-[16px] font-black uppercase tracking-tight text-[color:var(--ib-text)] md:text-[18px]">
            IMPORMASYON NG KUMPANYA
          </h2>
          <dl className="mt-4">
            {rows.map((r, i) => (
              <div
                key={r.label}
                className={`flex min-h-[48px] items-center justify-between gap-4 py-2 text-[15px] ${
                  i < rows.length - 1 ? "border-b border-[color:var(--ib-border)]" : ""
                }`}
              >
                <dt className="font-semibold text-[color:var(--ib-muted)]">{r.label}</dt>
                <dd className="flex items-center text-right text-[color:var(--ib-text)]">
                  {r.value}
                  {r.draft && <DraftBadge />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </div>
  );
}

export default CompanyInfo;