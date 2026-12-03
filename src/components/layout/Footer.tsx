import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import { products } from "../../data/products";
import { servicePages } from "../../data/solutions";
import { founder, siteConfig } from "../../data/site";

const columns = [
  { title: "Products", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })) },
  { title: "Digital Solutions", links: servicePages.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Olmyn Academy", href: "/academy" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          <div className="max-w-xs">
            <Image src="/logo-lockup.png" alt="Olmyn Technologies" width={678} height={227} className="h-12 w-auto" />
            <p className="mt-5">Digital products, practical business solutions and technology education.</p>
            <address className="mt-5 not-italic">
              {siteConfig.location}
              <br />
              <a href={`mailto:${siteConfig.contactEmail}`} className="break-words text-navy underline">
                {siteConfig.contactEmail}
              </a>
              <br />
              <a href={founder.linkedIn} target="_blank" rel="noopener noreferrer" className="text-navy underline">
                Founder on LinkedIn
              </a>
            </address>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-navy">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 hover:text-navy hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <p>Olpaid is a product of Olmyn Technologies.</p>
        </div>
      </Container>
    </footer>
  );
}
