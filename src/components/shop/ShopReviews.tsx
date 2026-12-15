import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { SHOPEE_COUNT, SHOPEE_RATING } from "@/components/home/Community";
import { useTestimonials } from "@/hooks/useTestimonials";

/** Rating + three short reviews, so buyers see proof where they decide. */
export function ShopReviews() {
  const { testimonials } = useTestimonials();
  const reviews = testimonials.filter((t) => t.body?.trim()).slice(0, 3);

  return (
    <div className="ib-sec ib-bg-red w-full">
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-14">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-1" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" />
            ))}
          </div>
          <h2 className="text-[26px] font-black uppercase leading-[1.1] text-white md:text-[34px]">
            {SHOPEE_RATING} sa {SHOPEE_COUNT} na review
          </h2>
          <Link to="/" hash="mga-review" className="text-[14px] font-bold text-white/80 underline underline-offset-2 hover:text-[color:var(--ib-gold)]">
            Tingnan ang mga review
          </Link>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-8 grid gap-3 md:grid-cols-3 md:gap-5">
            {reviews.map((t) => (
              <li key={t.id} className="flex flex-col rounded-[18px] border border-white/15 bg-black/35 p-5">
                <div className="flex gap-0.5" aria-label="5 bituin">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-[color:var(--ib-gold)] text-[color:var(--ib-gold)]" aria-hidden />
                  ))}
                </div>
                <p className="mt-3 line-clamp-4 text-[15px] italic leading-[1.55] text-white/90">“{t.body}”</p>
                <p className="mt-auto pt-4 text-[13px] font-bold text-white">
                  {t.author ?? "Customer"}
                  {t.location && <span className="font-medium text-white/60"> · {t.location}</span>}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ShopReviews;
