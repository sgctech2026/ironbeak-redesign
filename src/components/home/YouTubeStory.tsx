import { useState } from "react";
import { Play } from "lucide-react";

const VIDEO_ID = "eMkyQle7rhA";
const VIDEO_TITLE = "“Unang Try Ko, Nag-Resulta Agad, 7 Days.” | Iron Beak Talks with Ka IB Ferdinand Borton";

/** Customer interview from the Iron Beak YouTube channel. The player loads only after a tap. */
export function YouTubeStory() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="ib-sec ib-bg-a w-full">
      <section className="mx-auto max-w-[960px] px-5 py-12 md:px-8 md:py-16">
        <div className="text-center">
          <p className="ib-eyebrow text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--ib-gold)] md:text-[13px]">Iron Beak Talks</p>
          <h2 className="mt-2 text-[26px] font-black uppercase leading-[1.1] text-white md:text-[38px]">Pakinggan mismo sa kanya</h2>
          <p className="mx-auto mt-2 max-w-[620px] text-[14px] leading-[1.5] text-white/70 md:text-[16px]">Kuwento ni Ka IB Ferdinand Borton tungkol sa paggamit niya ng Iron Beak.</p>
        </div>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-[18px] border border-white/10 bg-black">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label={`I-play: ${VIDEO_TITLE}`} className="group absolute inset-0 block">
              <img src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" aria-hidden />
              <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--ib-cta)] text-white shadow-lg transition-transform group-hover:scale-110 md:size-20" aria-hidden>
                <Play size={32} className="ml-1 fill-white" />
              </span>
            </button>
          )}
        </div>
        <p className="mt-3 text-center text-[13px] text-white/55">{VIDEO_TITLE}</p>
      </section>
    </div>
  );
}

export default YouTubeStory;
