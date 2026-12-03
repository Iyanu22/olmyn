import { ReactNode } from "react";
import Link from "next/link";

const styles = {
  primary: "bg-navy text-white hover:bg-[#0d3795]",
  secondary: "border border-navy text-navy hover:bg-sky",
  light: "bg-white text-navy hover:bg-sky",
  /* Olpaid's own colours, for demo requests */
  mint: "bg-mint font-semibold! text-forest hover:bg-[#5fd0a5]",
  forest: "bg-forest text-white hover:bg-[#0b6b50]",
  outline: "border border-white/60 text-white hover:bg-white/10",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  /** Name recorded in analytics when clicked. */
  event?: string;
  className?: string;
};

export default function Button({ href, children, variant = "primary", event, className = "" }: ButtonProps) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      data-event={event}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-center font-medium transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
