import { Truck } from "lucide-react";
import { ANNOUNCEMENT } from "@/config/draft-content";

export function AnnouncementBar() {
  // Text lives in code (the old database value is ignored so edits here show up).
  // "COD Nationwide · Tatawagan ka muna…" -> white lead, gold remainder.
  const [lead, ...rest] = ANNOUNCEMENT.split(/\s*[·•|]\s*/);
  const tail = rest.join(" • ");

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="w-full overflow-hidden text-white"
      style={{ background: "linear-gradient(180deg, #c4120f 0%, #9c0c0c 100%)" }}
    >
      <div className="mx-auto flex h-9 min-h-[32px] items-center justify-center gap-2 px-3 md:h-11 md:gap-3 md:px-4">
        <Truck size={18} className="hidden shrink-0 text-[color:var(--ib-gold)] min-[400px]:block md:size-[22px]" aria-hidden />
        <p className="truncate text-center text-[10px] font-extrabold uppercase tracking-[0.02em] min-[370px]:text-[10.5px] min-[400px]:text-[11px] md:text-[15px] md:tracking-[0.06em]">
          {lead}
          {tail && (
            <>
              <span aria-hidden className="mx-1.5 md:mx-3">•</span>
              <span className="text-[color:var(--ib-gold)]">{tail}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default AnnouncementBar;
