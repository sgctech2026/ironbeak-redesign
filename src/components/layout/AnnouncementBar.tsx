import { Truck } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

export function AnnouncementBar() {
  const { settings } = useSettings();
  // "COD Nationwide · Bayad pagdating ng padala" -> white lead, gold remainder.
  const [lead, ...rest] = settings.announcement.split(/\s*[·•|]\s*/);
  const tail = rest.join(" • ");

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="w-full overflow-hidden text-white"
      style={{ background: "linear-gradient(180deg, #c4120f 0%, #9c0c0c 100%)" }}
    >
      <div className="mx-auto flex h-9 min-h-[32px] items-center justify-center gap-2 px-3 md:h-11 md:gap-3 md:px-4">
        <Truck size={18} className="shrink-0 text-[color:var(--ib-gold)] md:size-[22px]" aria-hidden />
        <p className="truncate text-center text-[11px] font-extrabold uppercase tracking-[0.06em] md:text-[15px]">
          {lead}
          {tail && (
            <>
              <span aria-hidden className="mx-2 md:mx-3">•</span>
              <span className="text-[color:var(--ib-gold)]">{tail}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default AnnouncementBar;
