import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

type Video = { src: string; poster?: string; name?: string };

/** Popup player for customer videos: fits the screen, controls along the bottom. */
export function VideoModal({ videos, index, onChange, onClose }: { videos: readonly Video[]; index: number; onChange: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const n = videos.length;
  const v = videos[index];
  const step = useCallback((d: number) => onChange((index + d + n) % n), [index, n, onChange]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, step]);

  // New video: start playing with sound (the click that opened it allows audio).
  useEffect(() => {
    setProgress(0);
    const el = ref.current;
    if (!el) return;
    el.muted = muted;
    el.play().catch(() => {
      el.muted = true;
      setMuted(true);
      void el.play().catch(() => setPaused(true));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const btn = "flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[color:var(--ib-gold)]";

  return (
    <div role="dialog" aria-modal="true" aria-label="Video ng customer" onClick={onClose} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 [backdrop-filter:blur(6px)]">
      <button type="button" onClick={onClose} aria-label="Isara" className={`${btn} absolute right-4 top-4 size-12`}>
        <X size={22} />
      </button>

      <div onClick={(e) => e.stopPropagation()} className="relative aspect-[9/16] h-[70vh] max-h-[640px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[18px] border border-white/10 bg-black">
        <video
          key={v.src}
          ref={ref}
          src={v.src}
          poster={v.poster}
          playsInline
          loop
          onClick={toggle}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
          aria-label={`Video ng customer ${index + 1}`}
          className="h-full w-full cursor-pointer object-cover"
        />
        {paused && (
          <button type="button" onClick={toggle} aria-label="I-play" className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
            <Play size={30} className="ml-1 fill-white" />
          </button>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
          <div className="h-full bg-[color:var(--ib-gold)]" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => step(-1)} aria-label="Nakaraang video" className={btn}>
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={toggle} aria-label={paused ? "I-play" : "I-pause"} className={btn}>
          {paused ? <Play size={20} className="ml-0.5" /> : <Pause size={20} />}
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !muted;
            setMuted(next);
            if (ref.current) ref.current.muted = next;
          }}
          aria-label={muted ? "Buksan ang tunog" : "I-mute"}
          className={btn}
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <span className="min-w-[44px] text-center text-[13px] font-semibold text-white/70">
          {index + 1} / {n}
        </span>
        <button type="button" onClick={() => step(1)} aria-label="Susunod na video" className={btn}>
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

export default VideoModal;
