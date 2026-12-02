import type { ComponentType } from "react";
import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import { founder, siteConfig } from "../../data/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Training", href: "/training" },
  { label: "Services", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

const getStartedLinks = [
  { label: "Enroll", href: "/enroll" },
  { label: "Book a Consultation", href: "/contact" },
  { label: "FAQ", href: "/#faq-heading" },
];

type SocialIcon = ComponentType<{ size?: number }>;

const socialLinks: { label: string; icon: SocialIcon; href: string }[] = [
  { label: "Email", icon: Mail, href: `mailto:${siteConfig.contactEmail}` },
  ...(founder.links[0]?.href
    ? [{ label: "LinkedIn", icon: FaLinkedin as SocialIcon, href: founder.links[0].href }]
    : []),
];

const linkClassName =
  "text-sm font-medium text-[var(--brand-heading)] transition-colors hover:text-[var(--brand-cta)] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function Footer() {
  return (
    <footer
      className="border-t border-[var(--border-default)]"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo-icon.png"
                alt="Olmyn Technologies"
                width={432}
                height={445}
                className="h-10 w-auto rounded-lg"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-semibold tracking-tight text-[var(--brand-heading)]">
                  OLMYN
                </span>
                <span className="text-[var(--text-secondary)] text-xs font-medium tracking-widest">
                  TECHNOLOGIES
                </span>
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] mt-4 max-w-xs text-sm leading-relaxed">
              Practical technology education, user-focused digital solutions and creative services for
              individuals and growing businesses.
            </p>
            <p className="mt-2 max-w-xs text-xs italic" style={{ color: "var(--text-secondary)" }}>
              {siteConfig.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-default)] text-[var(--brand-cta)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          <nav aria-label="Quick Links">
            <h3 className="text-[var(--brand-heading)] text-sm font-semibold uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Get Started">
            <h3 className="text-[var(--brand-heading)] text-sm font-semibold uppercase tracking-wide">
              Get Started
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {getStartedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[var(--brand-heading)] text-sm font-semibold uppercase tracking-wide">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a href={`mailto:${siteConfig.contactEmail}`} className={linkClassName}>
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li className="text-sm text-[var(--text-secondary)]">{siteConfig.location.display}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border-default)] py-6">
          <p className="text-[var(--text-secondary)] text-xs">
            © {new Date().getFullYear()} Olmyn Technologies. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
