import { useRef, useState } from "react";
import { Play } from "lucide-react";

/** Interviews from the Iron Beak YouTube channel (IRON BEAK PH). */
const VIDEOS = [
  {
    id: "eMkyQle7rhA",
    title: "“Unang Try Ko, Nag-Resulta Agad, 7 Days.”",
    guest: "Iron Beak Talks · Ka IB Ferdinand Borton",
  },
  {
    id: "KkvEH__FGko",
    title: "Hindi Paramihan ng Gamot, Kundi Pagpili ng Tama!",
    guest: "Iron Beak Spotlight · Boss Ronald at Boss Ken",
  },
  {
    id: "7XbS3pRNwFI",
    title: "“Kung Maganda ang Panunaw, Lalabas sa Katawan at Balahibo”",
    guest: "Iron Beak Talks · Ka-IBgang Jerome",
  },
] as const;

/** One YouTube player with a playlist beside it (below it on mobile). Tapping a video switches the player. */
export function YouTubeStory() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  // Some phones draw the YouTube player at a tiny size after it loads. Changing the
  // frame's width by a hair fires a resize inside it, and the player re-fits the box.
  const nudgeSize = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    const f = e.currentTarget;
    const bump = () => {
      f.style.width = "99.9%";
      requestAnimationFrame(() => requestAnimationFrame(() => (f.style.width = "")));
    };
    bump();
    window.setTimeout(bump, 700);
    window.setTimeout(bump, 1800);
  };
  const v = VIDEOS[active];

  // The player loads once, with the first video picked. Later picks are sent to the running
  // player (YouTube's loadVideoById), so the frame never reloads and keeps its full size.
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameVideo, setFrameVideo] = useState<string | null>(null);
  const pick = (i: number) => {
    setActive(i);
    if (!autoplay || !frameVideo) {
      setFrameVideo(VIDEOS[i].id);
      setAutoplay(true);
      return;
    }
    frameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "loadVideoById", args: [VIDEOS[i].id] }),
      "*",
    );
  };

  return (
    <div className="ib-sec ib-bg-b w-full">
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Iron Beak Talks</p>
          <h2 className="mt-3 text-[28px] font-black uppercase leading-[1.1] tracking-tight text-white md:text-[38px] lg:text-[48px]">Pakinggan mismo sa kanila</h2>
          <p className="mx-auto mt-2 max-w-[620px] text-[14px] leading-[1.5] text-white/70 md:text-[16px]">Mga kuwento ng mga gumagamit ng Iron Beak, mula sa aming YouTube channel.</p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-5">
          <div className="relative aspect-video w-full overflow-hidden rounded-[18px] border border-white/10 bg-black">
            {autoplay ? (
              <iframe
                /* One frame for every video (no remount), so it keeps its size when switching */
                onLoad={nudgeSize}
                ref={frameRef}
                src={`https://www.youtube-nocookie.com/embed/${frameVideo ?? v.id}?rel=0&autoplay=1&playsinline=1&enablejsapi=1`}
                title={`${v.title} | ${v.guest}`}
                width="100%"
                height="100%"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              /* Thumbnail first; the player loads on tap, already at the right size. */
              <button
                type="button"
                onClick={() => pick(active)}
                aria-label={`I-play: ${v.title}`}
                className="group absolute inset-0 h-full w-full"
              >
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" aria-hidden />
                <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e8211b] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105 md:size-20" aria-hidden>
                  <Play size={28} className="ml-1 fill-white text-white" />
                </span>
              </button>
            )}
          </div>

          <ul className="grid grid-cols-3 gap-2 lg:flex lg:flex-col lg:gap-3" aria-label="Iba pang video">
            {VIDEOS.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.id} className="lg:flex lg:flex-1">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={on || undefined}
                    className={`group flex w-full flex-col gap-2.5 rounded-[12px] border p-1 text-left lg:rounded-[14px] lg:p-3 transition-colors lg:h-full lg:justify-between ${
                      on ? "border-[color:var(--ib-gold)] bg-white/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/30"
                    }`}
                  >
                    {/* Title on top */}
                    <span className={`line-clamp-2 text-[14px] font-bold leading-snug max-lg:hidden md:text-[15px] ${on ? "text-white" : "text-white/90"}`}>{item.title}</span>
                    <span className="flex items-center gap-3">
                      <span className="relative aspect-video w-full shrink-0 overflow-hidden rounded-[9px] bg-black lg:w-[136px] lg:rounded-[10px]">
                        <img src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25" aria-hidden>
                          <span className={`flex size-8 items-center justify-center rounded-full ${on ? "bg-[color:var(--ib-gold)] text-black" : "bg-black/60 text-white"}`}>
                            <Play size={15} className={`ml-0.5 ${on ? "fill-black" : "fill-white"}`} />
                          </span>
                        </span>
                      </span>
                      <span className="hidden min-w-0 lg:block">
                        <span className="block text-[12px] font-semibold leading-snug text-[color:var(--ib-gold)]">{item.guest}</span>
                        <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.04em] ${on ? "bg-[color:var(--ib-gold)] text-black" : "bg-white/10 text-white/80"}`}>
                          {on ? "Pinapanood" : "Panoorin"}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default YouTubeStory;
