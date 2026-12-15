import { createFileRoute } from "@tanstack/react-router";
import { ProductReviewsPage } from "@/pages/ProductReviews";

export const Route = createFileRoute("/product/$slug_/reviews")({
  head: () => {
    const title = "Mga Review — Iron Beak Philippines";
    const description = "Basahin ang lahat ng review mula sa mga customer ng Iron Beak Philippines.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index,follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { slug } = Route.useParams();
  return <ProductReviewsPage slug={slug} />;
}
