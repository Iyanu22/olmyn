import { FileSignature, Rocket, SearchCheck, type LucideIcon } from "lucide-react";

/**
 * Homepage offer. Prices are "from" figures still being tested with customers;
 * every price on the homepage except the metadata reads from this file.
 */
export type Package = {
  name: string;
  /** The customer's situation, in their own words. */
  situation: string;
  startingPrice: string;
  billing: "one-off" | "monthly";
  includes: string[];
  cta: string;
  contactReason: "digital-solutions" | "visibility-care";
  highlighted?: boolean;
};

export const packages: Package[] = [
  {
    name: "One-page website",
    situation: "“We don't have a website.”",
    startingPrice: "₦60,000",
    billing: "one-off",
    includes: ["Your services, prices and location", "WhatsApp chat button", "Google search setup"],
    cta: "Get one page",
    contactReason: "digital-solutions",
  },
  {
    name: "Full website",
    situation: "“Ours looks outdated.”",
    startingPrice: "₦120,000",
    billing: "one-off",
    includes: ["A page for everything you offer", "Admission, booking or enquiry form", "WhatsApp button and Google profile"],
    cta: "Get a full website",
    contactReason: "digital-solutions",
    highlighted: true,
  },
  {
    name: "Monthly care",
    situation: "“No one has time to update it.”",
    startingPrice: "₦25,000",
    billing: "monthly",
    includes: ["Website updates", "Social media designs", "Short monthly report"],
    cta: "Get monthly care",
    contactReason: "visibility-care",
  },
];

export type ProcessStep = { icon: LucideIcon; title: string; description: string };

export const processSteps: ProcessStep[] = [
  { icon: SearchCheck, title: "Free review", description: "We check what customers see when they search for you." },
  { icon: FileSignature, title: "Written quote", description: "Price, scope and date agreed before you pay." },
  { icon: Rocket, title: "Build and launch", description: "Pay a deposit. Approve the site. Go live." },
];
