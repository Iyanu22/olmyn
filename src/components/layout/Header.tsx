"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { navigation } from "../../data/navigation";

export default function Header() {
  const pathname = usePathname();
  /** The open dropdown's label, "mobile" for the phone menu, or null. */
  const [open, setOpen] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (!(event instanceof KeyboardEvent) && header.current?.contains(event.target as Node)) return;
      setOpen(null);
      if (event instanceof KeyboardEvent) header.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus();
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkStyle = (href: string) =>
    `rounded px-3 py-2 text-[0.9375rem] font-medium ${isCurrent(href) ? "text-navy underline decoration-blue decoration-2 underline-offset-8" : "text-ink hover:text-navy"}`;
  const closeMenu = () => setOpen(null);
  const onOlpaid = pathname === "/products/olpaid";

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" onClick={closeMenu} className="shrink-0">
          <Image src="/logo-lockup.png" alt="Olmyn Technologies home" width={678} height={227} loading="eager" className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navigation.map((item) => (
              <li key={item.label} className="relative">
                {item.children ? (
                  <>
                    <button type="button" aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className={`flex items-center gap-1 ${linkStyle(item.href)}`}>
                      {item.label}
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                    {open === item.label && (
                      <ul className="absolute left-0 top-full mt-3 w-72 border border-line bg-white p-2 shadow-lg">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} onClick={closeMenu} className="block rounded px-3 py-2.5 hover:bg-sky">
                              <span className="block font-medium text-navy">{child.label}</span>
                              {child.detail && <span className="block text-sm">{child.detail}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} onClick={closeMenu} aria-current={isCurrent(item.href) ? "page" : undefined} className={linkStyle(item.href)}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={onOlpaid ? "/products/olpaid?request=A+demo#demo" : "/contact"}
            variant={onOlpaid ? "forest" : "primary"}
            event={onOlpaid ? "olpaid_demo_click" : "header_contact_click"}
            className="!px-4 !py-2.5 text-[0.9375rem]"
          >
            {onOlpaid ? "Book a Demo" : "Let's Talk"}
          </Button>
          <button
            type="button"
            aria-expanded={open === "mobile"}
            aria-controls="mobile-menu"
            aria-label={open === "mobile" ? "Close menu" : "Open menu"}
            onClick={() => setOpen(open === "mobile" ? null : "mobile")}
            className="rounded p-2 text-navy lg:hidden"
          >
            {open === "mobile" ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </Container>

      {open === "mobile" && (
        <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line lg:hidden">
          <Container className="py-4">
            <ul>
              {navigation.map((item) => (
                <li key={item.label} className="border-b border-line py-1 last:border-0">
                  <Link href={item.href} onClick={closeMenu} aria-current={pathname === item.href ? "page" : undefined} className="block py-2.5 text-lg font-medium text-navy">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="pb-2 pl-4">
                      {item.children
                        .filter((child) => child.href !== item.href)
                        .map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} onClick={closeMenu} className="block py-2">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
