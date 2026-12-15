import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Testimonial } from "@/types/catalog";

export function useTestimonials(productId?: string | null) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  const refetch = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    if (productId === null) {
      // product not resolved yet — stay in loading state
      setLoading(true);
      return () => {
        active = false;
      };
    }
    (async () => {
      setLoading(true);
      setError(null);
      let query = supabase
        .from("testimonials")
        .select("*")
        .eq("is_approved", true);
      if (productId) query = query.eq("product_id", productId);
      const { data, error: err } = await query.order("sort_order");
      if (!active) return;
      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }
      setTestimonials((data ?? []) as Testimonial[]);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [nonce, productId]);

  return { testimonials, loading, error, refetch };
}

export default useTestimonials;
