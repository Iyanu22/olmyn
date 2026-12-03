/** Website packages. Prices are starting prices; every page reads them from here. */
export type Package = {
  name: string;
  audience: string;
  startingPrice: string;
  monthly?: boolean;
  includes: string[];
  cta: string;
};

export const packages: Package[] = [
  {
    name: "One-page website",
    audience: "For businesses that don't have a website yet",
    startingPrice: "₦60,000",
    includes: ["Your services, prices and location", "WhatsApp chat button", "Google search setup"],
    cta: "Get one page",
  },
  {
    name: "Full website",
    audience: "For schools and businesses replacing an outdated site",
    startingPrice: "₦120,000",
    includes: ["A page for everything you offer", "Admission, booking or enquiry form", "WhatsApp button and Google profile"],
    cta: "Get a full website",
  },
  {
    name: "Monthly care",
    audience: "For businesses with no time to update their site",
    startingPrice: "₦25,000",
    monthly: true,
    includes: ["Website updates", "Social media designs", "Short monthly report"],
    cta: "Get monthly care",
  },
];
