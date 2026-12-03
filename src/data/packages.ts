/**
 * Website packages. Prices are starting prices; every page reads them from here.
 * The exclusions, customer responsibilities and support terms are awaiting owner approval.
 */
export type Package = {
  name: string;
  audience: string;
  startingPrice: string;
  billing: "project" | "monthly";
  includes: string[];
  excludes: string;
  youProvide: string;
  support: string;
  cta: string;
};

export const packages: Package[] = [
  {
    name: "One-page website",
    audience: "For businesses that don't have a website yet",
    startingPrice: "₦60,000",
    billing: "project",
    includes: ["Your services, prices and location", "WhatsApp chat button", "Google search setup"],
    excludes: "Extra pages, online payments and logo design.",
    youProvide: "Your service list, prices, photos and contact details.",
    support: "Agreed in your quote. Later updates are quoted separately or covered by Monthly care.",
    cta: "Get one page",
  },
  {
    name: "Full website",
    audience: "For schools and businesses replacing an outdated site",
    startingPrice: "₦120,000",
    billing: "project",
    includes: ["A page for everything you offer", "Admission, booking or enquiry form", "WhatsApp button and Google profile"],
    excludes: "Online payments, custom software and logo design.",
    youProvide: "Information and photos for each page, and one person to approve the work.",
    support: "Agreed in your quote. Later updates are quoted separately or covered by Monthly care.",
    cta: "Get a full website",
  },
  {
    name: "Monthly care",
    audience: "For businesses with a website and no time to update it",
    startingPrice: "₦25,000",
    billing: "monthly",
    includes: ["Website updates", "Social media designs", "Short monthly report"],
    excludes: "New pages, a redesign and the cost of adverts.",
    youProvide: "Your news, photos and price changes.",
    support: "Included while your plan is active. We agree the number of updates and designs first.",
    cta: "Get monthly care",
  },
];
