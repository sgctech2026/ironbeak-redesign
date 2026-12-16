import { useState } from "react";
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
  const v = VIDEOS[active];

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
            <iframe
              key={v.id}
              src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0${autoplay ? "&autoplay=1" : ""}`}
              title={`${v.title} | ${v.guest}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <ul className="flex flex-col gap-2.5 lg:gap-3" aria-label="Iba pang video">
            {VIDEOS.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.id} className="lg:flex lg:flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActive(i);
                      setAutoplay(true);
                    }}
                    aria-current={on || undefined}
                    className={`group flex w-full flex-col gap-2.5 rounded-[14px] border p-3 text-left transition-colors lg:h-full lg:justify-between ${
                      on ? "border-[color:var(--ib-gold)] bg-white/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/30"
                    }`}
                  >
                    {/* Title on top */}
                    <span className={`line-clamp-2 text-[14px] font-bold leading-snug md:text-[15px] ${on ? "text-white" : "text-white/90"}`}>{item.title}</span>
                    <span className="flex items-center gap-3">
                      <span className="relative aspect-video w-[128px] shrink-0 overflow-hidden rounded-[10px] bg-black lg:w-[136px]">
                        <img src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25" aria-hidden>
                          <span className={`flex size-8 items-center justify-center rounded-full ${on ? "bg-[color:var(--ib-gold)] text-black" : "bg-black/60 text-white"}`}>
                            <Play size={15} className={`ml-0.5 ${on ? "fill-black" : "fill-white"}`} />
                          </span>
                        </span>
                      </span>
                      <span className="min-w-0">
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
