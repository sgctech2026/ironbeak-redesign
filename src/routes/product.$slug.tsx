import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The old per-product pages now live in the Shop buy box.
 * Keep the URLs alive (ads, Shopee and Messenger links) by sending them to
 * /products with that product already picked.
 */
export const Route = createFileRoute("/product/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/products", search: { product: params.slug }, statusCode: 301 });
  },
});
