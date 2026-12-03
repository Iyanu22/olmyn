import type { MetadataRoute } from "next";
import { products } from "../data/products";
import { projects } from "../data/projects";
import { siteConfig } from "../data/site";
import { servicePages } from "../data/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/solutions",
    ...servicePages.map((s) => `/solutions/${s.slug}`),
    "/academy",
    "/projects",
    ...projects.filter((p) => !p.href).map((p) => `/projects/${p.slug}`),
    "/about",
    "/contact",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
