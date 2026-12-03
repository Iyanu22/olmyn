/** Add a product here and it appears in the menu, the footer, /products and the sitemap. */
export type Product = {
  slug: string;
  name: string;
  tagline: string;
  audience: string;
  description: string;
  icon: string;
  /** YouTube video ID of the product demonstration. The page shows a placeholder until this is set. */
  demoVideoId: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const products: Product[] = [
  {
    slug: "olpaid",
    name: "Olpaid",
    tagline: "School fee management, without the paperwork.",
    audience: "For schools and tutorial centres",
    description:
      "Manage school fees, record payments, issue receipts and track outstanding balances from one simple platform.",
    icon: "/olpaid/icon.svg",
    demoVideoId: "",
    image: {
      src: "/olpaid/dashboard.webp",
      alt: "Olpaid's fee overview, showing fees expected, collected and still owed for the month",
      width: 1920,
      height: 1195,
    },
  },
];
