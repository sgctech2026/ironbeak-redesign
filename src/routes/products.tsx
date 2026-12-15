import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/pages/Shop";

const title =
  "Mga Produkto — Piliin ang Bagay sa Alaga Mo | Iron Beak Philippines";
const description =
  "Piliin ang produkto ng Iron Beak Philippines — Gamefowl Drops, Power On, o Combination. COD nationwide.";

export const Route = createFileRoute("/products")({
  validateSearch: (s: Record<string, unknown>): { product?: string; variant?: string } => ({
    ...(typeof s.product === "string" ? { product: s.product } : {}),
    ...(typeof s.variant === "string" ? { variant: s.variant } : {}),
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ShopPage,
});