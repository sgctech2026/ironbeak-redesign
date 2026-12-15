import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ContactModal } from "@/components/layout/ContactModal";

type Ctx = { openContact: () => void };

const ContactContext = createContext<Ctx>({ openContact: () => {} });

/**
 * Site-wide "Magtanong" popup. Replaces the old /contact page: any button can
 * call openContact(), and /contact itself redirects to /?contact=1, which
 * opens the popup on arrival.
 */
export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openContact = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("contact") === "1") {
      setOpen(true);
      url.searchParams.delete("contact");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
  }, []);

  return (
    <ContactContext.Provider value={{ openContact }}>
      {children}
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </ContactContext.Provider>
  );
}

export const useContact = () => useContext(ContactContext);

/** Inline trigger for text links ("Magtanong sa amin"). */
export function ContactTrigger({
  className = "",
  children,
  label,
}: {
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const { openContact } = useContact();
  return (
    <button type="button" onClick={openContact} aria-label={label} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}
