import type { MetadataRoute } from "next";
import { siteConfig } from "../data/site";
import { projects } from "../data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/training",
    "/solutions",
    "/projects",
    "/about",
    "/contact",
    "/enroll",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/work/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
