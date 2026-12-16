import { ArrowRight, Users } from "lucide-react";
import { ANNOUNCEMENT } from "@/config/draft-content";
import { TRIBE_GROUP_URL } from "@/config/official-pages";

/** Top bar: invites visitors to the Sabungeros' Tribe Facebook group (the whole bar is the link). */
export function AnnouncementBar() {
  // "10K+ Ka-IBgan · Sumali sa…" -> white lead, gold remainder.
  const [lead, ...rest] = ANNOUNCEMENT.split(/\s*[·•|]\s*/);
  const tail = rest.join(" • ");

  return (
    <a
      href={TRIBE_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ANNOUNCEMENT} (Facebook group)`}
      className="group block w-full overflow-hidden text-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--ib-gold)]"
      style={{ background: "linear-gradient(180deg, #c4120f 0%, #9c0c0c 100%)" }}
    >
      <span className="mx-auto flex h-9 min-h-[32px] items-center justify-center gap-2 px-3 md:h-11 md:gap-3 md:px-4">
        <Users size={18} className="hidden shrink-0 text-[color:var(--ib-gold)] min-[400px]:block md:size-[22px]" aria-hidden />
        <span className="truncate text-center text-[10px] font-extrabold uppercase tracking-normal md:text-[15px] md:tracking-[0.06em]">
          {lead}
          {tail && (
            <>
              <span aria-hidden className="mx-1.5 md:mx-3">•</span>
              <span className="text-[color:var(--ib-gold)] underline-offset-4 group-hover:underline">{tail}</span>
            </>
          )}
        </span>
        <ArrowRight size={16} strokeWidth={2.75} className="shrink-0 text-[color:var(--ib-gold)] transition-transform group-hover:translate-x-0.5 md:size-5" aria-hidden />
      </span>
    </a>
  );
}

export default AnnouncementBar;
