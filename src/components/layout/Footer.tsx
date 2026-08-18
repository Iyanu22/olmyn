import { Globe, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import NewsletterForm from "./NewsletterForm";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Training", href: "/training" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

const trainingLinks = [
  { label: "Web Development", href: "/training" },
  { label: "Curriculum", href: "/#learning-roadmap-heading" },
  { label: "FAQ", href: "/#faq-heading" },
];

const socialLinks = [
  { label: "Email", icon: Mail, href: "#" },
  { label: "Phone", icon: Phone, href: "#" },
  { label: "Website", icon: Globe, href: "#" },
];

const linkClassName =
  "text-sm font-medium text-[var(--brand-heading)] transition-colors hover:text-[var(--brand-cta)]";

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
              Practical web development training and real software solutions
              for growing businesses.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-default)] text-[var(--brand-cta)] transition-colors hover:bg-[var(--bg-hover)]"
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

          <nav aria-label="Training">
            <h3 className="text-[var(--brand-heading)] text-sm font-semibold uppercase tracking-wide">
              Training
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {trainingLinks.map((link) => (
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
              Newsletter
            </h3>
            <p className="text-[var(--text-secondary)] mt-4 text-sm leading-relaxed">
              Get updates on new cohorts and features — no spam.
            </p>
            <NewsletterForm />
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