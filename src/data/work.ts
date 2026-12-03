import { projects } from "./projects";

/** One image in a service page's collage. */
export type WorkImage = { src: string; alt: string; caption: string };

/** Work shown as examples on the Digital Solutions pages, besides the main projects. */
const examples: Record<string, WorkImage> = {
  "olmyn-brand": {
    src: "/projects/olmyn-brand.webp",
    alt: "Olmyn's logo, app icon, colours and typeface",
    caption: "Olmyn. Our own brand identity.",
  },
  "olpaid-brand": {
    src: "/projects/olpaid-brand.webp",
    alt: "Olpaid's logo, colours and typeface",
    caption: "Olpaid. Brand identity for our own product.",
  },
  "olpaid-graphic": {
    src: "/projects/olpaid-graphic.webp",
    alt: "A green Olpaid graphic with the headline Every naira, accounted for, beside a paid receipt",
    caption: "Olpaid. Social media graphic.",
  },
  tiebreak: {
    src: "/projects/tiebreak.webp",
    alt: "Tiebreak's home page with the headline Settle it in the group chat",
    caption: "Tiebreak. Founder's project.",
  },
  bookshelf: {
    src: "/projects/bookshelf-stats.webp",
    alt: "Bookshelf's statistics page, with charts of books read each month",
    caption: "Bookshelf. Founder's project.",
  },
};

export function work(slug: string, image?: { src: string; alt: string }): WorkImage {
  const project = projects.find((p) => p.slug === slug);
  const found = examples[slug] ?? (project && { ...project.image, caption: `${project.name}. ${project.classification}.` });
  if (!found) throw new Error(`Unknown work: ${slug}`);
  return { ...found, ...image };
}
