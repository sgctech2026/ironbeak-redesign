import type { ReactNode } from "react";

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 ${className}`}>
      {children}
    </section>
  );
}

export default Section;