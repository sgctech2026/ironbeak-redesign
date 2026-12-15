import { createFileRoute } from "@tanstack/react-router";
import { ThankYouPage } from "@/pages/ThankYou";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Salamat sa Order Mo | Iron Beak Philippines" },
      { name: "description", content: "Natanggap na namin ang order mo. Tatawagan ka namin para kumpirmahin bago ipadala." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Salamat sa Order Mo | Iron Beak Philippines" },
      { property: "og:description", content: "Order confirmation — Iron Beak Philippines." },
    ],
  }),
  component: ThankYouPage,
});