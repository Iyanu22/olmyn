import type { Metadata } from "next";
import { siteConfig } from "../data/site";

type PageMeta = { title: string; description: string; path: string; image?: string };

/** Complete metadata for one page. Next.js replaces nested objects such as openGraph, so every page sends them whole. */
export function pageMetadata({ title, description, path, image = "/og.png" }: PageMeta): Metadata {
  const fullTitle = title.includes("Olmyn") ? title : `${title} | ${siteConfig.name}`;
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_NG", url: path, siteName: siteConfig.name, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
