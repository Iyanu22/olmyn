import { ReactNode } from "react";
import Link from "next/link";

type TextLinkProps = { href: string; children: ReactNode; event?: string; className?: string };

export default function TextLink({ href, children, event, className = "text-navy" }: TextLinkProps) {
  return (
    <Link href={href} data-event={event} className={`inline-block font-medium underline decoration-blue decoration-2 underline-offset-[6px] hover:decoration-current ${className}`}>
      {children}
    </Link>
  );
}
