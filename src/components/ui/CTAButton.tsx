import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
};

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-[color:var(--ib-cta)] text-white hover:bg-[color:var(--ib-cta-hover)] hover:-translate-y-px active:translate-y-0 ib-shimmer ib-pulse-glow",
  secondary: "bg-transparent border-2 border-[color:var(--ib-gold)] text-[color:var(--ib-gold)] hover:bg-[color:var(--ib-gold)] hover:text-black",
  ghost: "bg-transparent text-[color:var(--ib-text)] hover:text-[color:var(--ib-gold)]",
};

const SIZE: Record<Size, string> = {
  md: "min-h-[48px] px-5 text-[13px]",
  lg: "min-h-[56px] px-6 text-[15px]",
};

export const CTAButton = forwardRef<HTMLButtonElement, Props>(function CTAButton(
  { variant = "primary", size = "md", fullWidth, className = "", children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-[var(--ib-radius)] font-extrabold uppercase tracking-[0.06em] transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT[variant]} ${SIZE[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
});

export default CTAButton;