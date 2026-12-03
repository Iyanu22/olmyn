import { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  inverse:
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-medium transition-opacity hover:opacity-90 bg-white text-[var(--brand-heading)]",
};

export default function Button({ children, href, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`${variantStyles[variant]} ${focusRing} ${className}`}>
      {children}
    </Link>
  );
}
