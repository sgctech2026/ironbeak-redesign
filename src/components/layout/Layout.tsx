import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { StickyOrderBar } from "./StickyOrderBar";
import { OfferProvider } from "@/context/OfferContext";
import { ContactProvider } from "@/context/ContactContext";

export function Layout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const hideFooter = pathname.startsWith("/checkout");

  // New page: start at the top, unless the link targets a section (#faq).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }
    // Jump to the section, then once more after content above it (catalog,
    // images) has loaded and pushed it down.
    const jump = () => document.getElementById(hash)?.scrollIntoView({ behavior: "instant", block: "start" });
    jump();
    const t = window.setTimeout(jump, 700);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  // Full page loads with a #section (e.g. the /faq redirect): the router may
  // reset the scroll after hydration, so jump again once things settle.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    const timers = [250, 900].map((ms) => window.setTimeout(jump, ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <OfferProvider>
      <ContactProvider>
        <div className="flex min-h-screen flex-col bg-[color:var(--ib-bg)] text-[color:var(--ib-text)]">
          <AnnouncementBar />
          <SiteNav />
          <main className="flex-1">{children}</main>
          {!hideFooter && <SiteFooter />}
          <StickyOrderBar />
        </div>
      </ContactProvider>
    </OfferProvider>
  );
}

export default Layout;