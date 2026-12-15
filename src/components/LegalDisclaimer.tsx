import { useSettings } from "@/hooks/useSettings";

export function LegalDisclaimer({ className = "" }: { className?: string }) {
  const { settings } = useSettings();
  return (
    <p
      className={`max-w-[720px] text-[13px] leading-[1.6] text-[color:var(--ib-muted)] lg:max-w-none lg:whitespace-nowrap ${className}`}
    >
      {settings.legal_disclaimer}
    </p>
  );
}

export default LegalDisclaimer;
