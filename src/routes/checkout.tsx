import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/pages/Checkout";

export const Route = createFileRoute("/checkout")({
  validateSearch: (s: Record<string, unknown>) => ({
    variant: typeof s.variant === "string" ? s.variant : undefined,
    product: typeof s.product === "string" ? s.product : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Checkout — COD Order | Iron Beak Philippines" },
      { name: "description", content: "Cash on Delivery checkout." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});