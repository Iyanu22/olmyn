import { products } from "./products";
import { servicePages } from "./solutions";

export type NavItem = { label: string; href: string; children?: { label: string; detail?: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [...products.map((p) => ({ label: p.name, detail: p.tagline, href: `/products/${p.slug}` })), { label: "All products", href: "/products" }],
  },
  {
    label: "Digital Solutions",
    href: "/solutions",
    children: [...servicePages.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })), { label: "All solutions", href: "/solutions" }],
  },
  { label: "Academy", href: "/academy" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
