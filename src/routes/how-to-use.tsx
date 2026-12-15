import { createFileRoute } from "@tanstack/react-router";
import { HowToUsePage } from "@/pages/HowToUse";

export const Route = createFileRoute("/how-to-use")({
  head: () => ({
    meta: [
      { title: "Paano Gamitin | Iron Beak Philippines" },
      { name: "description", content: "Gabay sa paggamit ng Power On, Iron Beak Drops at Combo: tamang dami, paraan, programa, at paano itago. Para sa gamefowl." },
      { property: "og:title", content: "Paano Gamitin | Iron Beak Philippines" },
      { property: "og:description", content: "Gabay sa paggamit ng Power On, Iron Beak Drops at Combo: tamang dami, paraan, programa, at paano itago. Para sa gamefowl." },
    ],
  }),
  component: HowToUsePage,
});