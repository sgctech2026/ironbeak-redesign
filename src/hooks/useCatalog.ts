import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { PRODUCT_DESCRIPTIONS } from "@/config/product-descriptions";
import type { Product, Variant } from "@/types/catalog";

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  const refetch = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      const [p, v] = await Promise.all([
        supabase.from("products").select("*").eq("is_active", true).order("sort_order"),
        supabase.from("product_variants").select("*").order("sort_order"),
      ]);
      if (!active) return;
      if (p.error || v.error) {
        setError(p.error?.message || v.error?.message || "Failed to load catalog");
        setLoading(false);
        return;
      }
      setProducts(
        ((p.data ?? []) as Product[]).map((row) => ({
          ...row,
          // The DB still holds the old long name; the brand uses "Iron Beak Drops".
          name: row.name.replace(/Iron Beak Gamefowl Drops/i, "Iron Beak Drops"),
          description:
            PRODUCT_DESCRIPTIONS[row.id] ??
            PRODUCT_DESCRIPTIONS[row.slug] ??
            row.description ??
            "",
          gallery: Array.isArray(row.gallery)
            ? row.gallery.filter((u): u is string => typeof u === "string")
            : [],
          featured_videos: Array.isArray(row.featured_videos)
            ? row.featured_videos.filter((u): u is string => typeof u === "string")
            : [],
        })),
      );
      // "Pinakasulit" is the 3-bottle pack of each product (lowest price per bottle among the
      // main packs). The DB flag is used only for a product that has no 3-bottle pack.
      const rows = (v.data ?? []) as Variant[];
      const hasThree = new Set(rows.filter((r) => r.qty === 3).map((r) => r.product_id));
      setVariants(rows.map((r) => (hasThree.has(r.product_id) ? { ...r, is_highlight: r.qty === 3 } : r)));
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [nonce]);

  const variantsFor = useCallback(
    (productId: string) =>
      variants
        .filter((v) => v.product_id === productId)
        .sort((a, b) => a.sort_order - b.sort_order),
    [variants],
  );

  const productBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug) ?? null,
    [products],
  );

  const highlightVariant = useCallback(
    (productId: string) => {
      const list = variantsFor(productId);
      return list.find((v) => v.is_highlight) ?? list[0] ?? null;
    },
    [variantsFor],
  );

  return { products, variants, loading, error, refetch, variantsFor, productBySlug, highlightVariant };
}

export default useCatalog;
