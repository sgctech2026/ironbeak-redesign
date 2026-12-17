import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ShoppingBag, ShoppingCart, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "./Logo";
import { useContact } from "@/context/ContactContext";
import { TRIBE_GROUP_URL } from "@/config/official-pages";

type NavLinkItem = { to: string; label: string; exact?: boolean; hash?: string };

const NAV_LINKS: NavLinkItem[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/products", label: "Products" },
  { to: "/how-to-use", label: "How to Use" },
];

const MOBILE_LINKS: NavLinkItem[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/products", label: "Products" },
  { to: "/how-to-use", label: "How to Use" },
];

function NavLink({ to, label, exact, hash }: NavLinkItem) {
  return (
    <Link
      to={to}
      hash={hash}
      activeOptions={{ exact: !!exact || !!hash, includeHash: !!hash }}
      className="inline-flex h-12 items-center whitespace-nowrap px-1 text-[14px] font-bold uppercase tracking-[0.06em] lg:text-[15px] text-[color:var(--ib-text)] transition-colors duration-150 hover:text-[color:var(--ib-gold)] data-[status=active]:text-[color:var(--ib-gold)] data-[status=active]:border-b-2 data-[status=active]:border-[color:var(--ib-gold)]"
    >
      {label}
    </Link>
  );
}

export function SiteNav() {
  const { openContact } = useContact();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const activeEl = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (activeEl === first || !panel.contains(activeEl))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href], button")?.focus();
    }, 0);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--ib-border)] backdrop-blur-md" style={{ backgroundColor: "rgba(13,13,13,0.92)" }}>
      {/* Desktop: logo left, links centred, order button right. Equal side
          columns keep the links in the true centre of the bar. */}
      <div className="mx-auto hidden h-[88px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-8 lg:grid">
        <div className="flex items-center justify-self-start">
          <Logo height={54} />
        </div>
        <nav aria-label="Pangunahing menu" className="flex items-center gap-10 xl:gap-14">
          {NAV_LINKS.map((l) => <NavLink key={l.label} {...l} />)}
        </nav>
        <Link
          to="/products"
          search={{ product: "power-on" }}
          hash="buy-box"
          className="ib-cta-fx ib-cta-fx--lite inline-flex min-h-[52px] items-center justify-center gap-2.5 justify-self-end rounded-full bg-[color:var(--ib-cta)] px-8 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-[color:var(--ib-cta-hover)] active:translate-y-0"
        >
          <ShoppingCart size={20} strokeWidth={2.5} aria-hidden />
          I-Order (COD)
        </Link>
      </div>

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 lg:hidden">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Isara ang menu" : "Buksan ang menu"}
          aria-expanded={open}
          className="inline-flex h-12 w-12 items-center justify-center text-[color:var(--ib-text)]"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
        <Logo height={32} />
        <Link
          to="/products"
          aria-label="Mga produkto"
          className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--ib-radius)] text-[color:var(--ib-text)] transition-colors hover:text-[color:var(--ib-gold)]"
        >
          <ShoppingBag size={26} />
        </Link>
      </div>

      {open && mounted && createPortal(
        <div className="lg:hidden">
          <div
            onClick={() => setOpen(false)}
            aria-hidden
            className="ib-menu-backdrop fixed inset-0 z-[90]"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)" }}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="ib-menu-panel fixed left-3 right-3 top-[64px] z-[100] mx-auto max-w-[420px] rounded-[18px] border border-[color:var(--ib-border)] bg-[color:var(--ib-surface)] p-4"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}
          >
            <div className="flex items-center justify-between">
              <span className="px-[14px] text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--ib-muted)]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Isara ang menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--ib-surface-2)] text-[color:var(--ib-text)] transition-colors duration-150 hover:text-[color:var(--ib-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ib-surface)]"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1 pt-3">
              {MOBILE_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  hash={l.hash}
                  activeOptions={{ exact: !!l.exact || !!l.hash, includeHash: !!l.hash }}
                  onClick={() => setOpen(false)}
                  className="relative flex min-h-[52px] w-full items-center rounded-[12px] px-[14px] py-3 text-[16px] font-semibold uppercase tracking-[0.04em] text-[color:var(--ib-text)] transition-colors duration-150 before:absolute before:left-0 before:top-1/2 before:hidden before:h-6 before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-[color:var(--ib-gold)] hover:bg-[rgba(255,255,255,0.04)] hover:text-[color:var(--ib-gold)] active:bg-[rgba(255,255,255,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] data-[status=active]:bg-[color:var(--ib-surface-2)] data-[status=active]:text-[color:var(--ib-gold)] data-[status=active]:before:block"
                >
                  {l.label}
                </Link>
              ))}
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpen(false);
                  openContact();
                }}
                className="relative flex min-h-[52px] w-full items-center rounded-[12px] px-[14px] py-3 text-left text-[16px] font-semibold uppercase tracking-[0.04em] text-[color:var(--ib-text)] transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)] hover:text-[color:var(--ib-gold)] active:bg-[rgba(255,255,255,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)]"
              >
                Contact
              </button>
              <a
                href={TRIBE_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="relative flex min-h-[52px] w-full items-center gap-2.5 rounded-[12px] px-[14px] py-3 text-[16px] font-semibold uppercase tracking-[0.04em] text-[color:var(--ib-gold)] transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)] active:bg-[rgba(255,255,255,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)]"
              >
                <Users size={20} aria-hidden />
                Sumali sa Tribe
              </a>
            </nav>
            <div className="mt-4 border-t border-[color:var(--ib-border)] pt-4">
              <Link
              to="/products"
              search={{ product: "power-on" }}
              hash="buy-box"
              onClick={() => setOpen(false)}
              className="ib-cta-fx flex min-h-[52px] w-full items-center justify-center rounded-[var(--ib-radius)] bg-[color:var(--ib-cta)] text-[15px] font-extrabold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[color:var(--ib-cta-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ib-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ib-surface)]"
            >
              I-Order (COD)
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}

export default SiteNav;
