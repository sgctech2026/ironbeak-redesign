export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "text-center" : "text-left";
  return (
    <div className={alignCls}>
      {eyebrow && (
        <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--ib-gold)] md:text-[14px]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-[26px] font-black uppercase tracking-tight md:text-[40px]">{title}</h2>
      {subtitle && (
        <p className={`mt-3 max-w-[640px] text-[16px] text-[color:var(--ib-muted)] md:text-[18px] ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;