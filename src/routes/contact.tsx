import { createFileRoute, redirect } from "@tanstack/react-router";

// The contact page was replaced by a site-wide popup. Old links to /contact
// land on the home page with the popup open.
export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ href: "/?contact=1" });
  },
});
