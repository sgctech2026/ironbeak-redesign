import { createFileRoute, redirect } from "@tanstack/react-router";

// The FAQ page was folded into the home page's FAQ section. Old links to /faq
// land there.
export const Route = createFileRoute("/faq")({
  beforeLoad: () => {
    throw redirect({ href: "/#faq" });
  },
});
