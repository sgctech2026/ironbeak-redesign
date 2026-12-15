import { createFileRoute, redirect } from "@tanstack/react-router";

// The About page was dropped: everything on it already lives on the home page.
// Old links to /about land there.
export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ href: "/" });
  },
});
