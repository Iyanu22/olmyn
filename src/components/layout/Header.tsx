"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container";

const NavLinks = [
  { label: "Training", href: "/training" },
  { label: "Services", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [renderedPathname, setRenderedPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !menuButtonRef.current?.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 px-2 pt-2 md:px-3 md:pt-3">
      <div
        className={`rounded-b-2xl transition-colors duration-300 ${
          scrolled
            ? "bg-white border-b border-[var(--border-default)] shadow-sm"
            : "bg-white/70 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <Container>
          <div className="flex h-16 md:h-20 items-center justify-between">
            <Link href="/" className={`shrink-0 rounded-md ${focusRing}`}>
              <Image
                src="/logo.png"
                alt="Olmyn Technologies"
                width={769}
                height={369}
                priority
                className="h-9 w-auto md:h-11"
              />
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
              {NavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`text-sm transition-colors rounded-sm underline-offset-4 ${focusRing} ${
                    isActive(link.href)
                      ? "font-semibold text-[var(--brand-cta)] underline"
                      : "font-medium text-[var(--text-primary)] hover:text-[var(--brand-cta)]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/contact" className={`btn-secondary ${focusRing}`}>
                Book a Consultation
              </Link>
              <Link href="/enroll" className={`btn-primary ${focusRing}`}>
                Join Our Training
              </Link>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
              className={`md:hidden inline-flex items-center justify-center rounded-md p-2 text-[var(--brand-heading)] ${focusRing}`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileOpen && (
            <div
              id="mobile-menu"
              ref={mobileMenuRef}
              className="md:hidden pb-6 border-t border-[var(--border-default)]"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1 pt-4">
                {NavLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`rounded-md px-2 py-2.5 text-base font-medium transition-colors ${focusRing} ${
                      isActive(link.href)
                        ? "text-[var(--brand-cta)] bg-[var(--bg-hover)]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-hover)] hover:text-[var(--brand-cta)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-3 pt-4">
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className={`btn-secondary text-center ${focusRing}`}
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/enroll"
                  onClick={closeMobileMenu}
                  className={`btn-primary text-center ${focusRing}`}
                >
                  Join Our Training
                </Link>
              </div>
            </div>
          )}
        </Container>
      </div>
    </header>
  );
}
