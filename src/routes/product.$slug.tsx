import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/pages/Product";

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export const Route = createFileRoute("/product/$slug")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { variant?: string } =>
    typeof s.variant === "string" ? { variant: s.variant } : {},
  head: ({ params }) => {
    const title = `${titleCase(params.slug)} — Iron Beak Philippines`;
    const description =
      "Supplement para sa gamefowl. COD nationwide, bayad pagdating ng padala.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { slug } = Route.useParams();
  const { variant } = Route.useSearch();
  return <ProductPage slug={slug} initialVariantId={variant} />;
}
