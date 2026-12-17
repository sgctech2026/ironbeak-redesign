import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Faq } from "@/types/catalog";
import { PRODUCT_FAQS } from "@/config/product-faqs";

export type FaqCategoryMap = {
  order: Faq[];
  delivery: Faq[];
  product: Faq[];
  usage: Faq[];
};

export function useFaqs() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  const refetch = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase.from("faqs").select("*").order("sort_order");
      if (!active) return;
      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }
      setFaqs([...((data ?? []) as Faq[]), ...PRODUCT_FAQS]);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [nonce]);

  const grouped = useMemo<FaqCategoryMap>(() => {
    const base: FaqCategoryMap = { order: [], delivery: [], product: [], usage: [] };
    for (const f of faqs) {
      const key = (f.category ?? "").toLowerCase();
      if (key === "order" || key === "delivery" || key === "product" || key === "usage") {
        base[key].push(f);
      }
    }
    return base;
  }, [faqs]);

  const faqsByCategory = useCallback(() => grouped, [grouped]);

  return { faqs, loading, error, refetch, faqsByCategory };
}

/** Adapts DB rows to the shared Accordion item shape. */
export function toAccordionItems(rows: Faq[]) {
  return rows.map((f) => ({ q: f.question, a: f.answer, draft: f.is_draft }));
}

export default useFaqs;
