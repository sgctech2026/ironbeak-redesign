import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old per-product reviews page: reviews now sit on the Shop page. */
export const Route = createFileRoute("/product/$slug_/reviews")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/products", search: { product: params.slug }, hash: "mga-review", statusCode: 301 });
  },
});
