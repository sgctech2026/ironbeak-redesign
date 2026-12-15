import { useEffect, useState } from "react";
import { Star, User, X } from "lucide-react";
import type { Testimonial } from "@/types/catalog";

export function formatReviewDate(value: string | null) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function ReviewAvatar({ t }: { t: Testimonial }) {
  const [failed, setFailed] = useState(false);
  if (t.avatar_url && !failed) {
    return (
      <img
        src={t.avatar_url}
        alt={t.author ?? "Customer"}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-10 w-10 shrink-0 rounded-full border border-[color:var(--ib-border)] object-cover"
      />
    );
  }
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--ib-border)] bg-[color:var(--ib-surface-2)]">
      <User size={20} className="text-[color:var(--ib-muted)]" aria-hidden />
    </span>
  );
}

export function ReviewStars() {
  return (
    <div className="mt-3 flex items-center gap-[2px]" role="img" aria-label="5 sa 5 na bituin">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={16}
          aria-hidden
          style={{ fill: "var(--ib-gold)", color: "var(--ib-gold)" }}
        />
      ))}
    </div>
  );
}

function ImageLightbox({ url, onClose }: { url: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Larawan ng review"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(14px)" }}
    >
      <img
        src={url}
        alt="Larawan ng review"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-auto max-w-full animate-scale-in rounded-[var(--ib-radius)] border border-[color:var(--ib-gold)] object-contain shadow-[0_24px_70px_rgba(0,0,0,0.7)]"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Isara ang larawan"
        className="absolute right-4 top-4 flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[color:var(--ib-gold)] text-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
        style={{ background: "rgba(0,0,0,0.55)" }}
      >
        <X size={24} />
      </button>
    </div>
  );
}

export function ReviewCard({ t, imageSize = "lg" }: { t: Testimonial; imageSize?: "sm" | "lg" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const date = formatReviewDate(t.review_date);
  return (
    <article className="rounded-[var(--ib-radius)] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-[18px] md:p-5">
      <div className="flex items-start gap-3">
        <ReviewAvatar t={t} />
        <div className="min-w-0">
          <p className="text-[15px] font-extrabold text-[color:var(--ib-text)]">
            {t.author ?? "Verified Buyer"}
          </p>
          {t.location && <p className="text-[13px] text-[color:var(--ib-muted)]">{t.location}</p>}
          {date && <p className="text-[12px] text-[color:var(--ib-muted)]">{date}</p>}
        </div>
      </div>
      {t.variation && (
        <span className="mt-2 inline-block rounded-full bg-[color:var(--ib-surface-2)] px-3 py-1 text-[12px] font-bold text-[color:var(--ib-gold)]">
          {t.variation}
        </span>
      )}
      <ReviewStars />
      <p className="mt-2 text-[15px] leading-[1.6] text-[color:var(--ib-text)] md:text-[16px]">{t.body}</p>
      {t.image_url && !imgFailed && (
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Palakihin ang larawan ng review"
          className="mt-3 block overflow-hidden rounded-lg border border-[color:var(--ib-border)] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ib-gold)]"
        >
          <img
            src={t.image_url}
            alt="Larawan ng review"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={
              imageSize === "sm"
                ? "h-24 w-24 object-cover"
                : "h-[120px] w-[120px] object-cover md:h-40 md:w-40"
            }
          />
        </button>
      )}
      {zoomed && t.image_url && <ImageLightbox url={t.image_url} onClose={() => setZoomed(false)} />}
    </article>
  );
}

export default ReviewCard;
