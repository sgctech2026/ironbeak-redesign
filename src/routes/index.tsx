import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iron Beak Philippines — Para sa tapang na hindi bumibitaw" },
      { name: "description", content: "Gamefowl supplements para sa panabong. COD Nationwide, bayad pagdating." },
      { property: "og:title", content: "Iron Beak Philippines — Para sa tapang na hindi bumibitaw" },
      { property: "og:description", content: "Gamefowl supplements para sa panabong. COD Nationwide, bayad pagdating." },
    ],
  }),
  component: HomePage,
});
