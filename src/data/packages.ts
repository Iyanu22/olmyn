import {
  AppWindow,
  CalendarClock,
  FileSignature,
  HandCoins,
  LayoutTemplate,
  MessageSquareText,
  Rocket,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Homepage offer for the SME digital-presence business.
 *
 * Prices are "starting from" figures for the entry scope of each package.
 * They are working prices to validate with real customers — adjust them here
 * as quotes are won or lost; every price on the homepage reads from this file.
 */

export type Package = {
  icon: LucideIcon;
  name: string;
  tagline: string;
  startingPrice: string;
  billing: "one-off" | "monthly";
  bestFor: string;
  includes: string[];
  highlighted?: boolean;
};

export const packages: Package[] = [
  {
    icon: LayoutTemplate,
    name: "Starter Landing Page",
    tagline: "One clear page that tells customers who you are and how to reach you.",
    startingPrice: "₦60,000",
    billing: "one-off",
    bestFor: "Businesses with no website, or that only sell through Instagram and WhatsApp.",
    includes: [
      "Mobile-friendly single page",
      "Your services, prices or menu, and location",
      "Click-to-chat WhatsApp button",
      "Enquiry form sent straight to you",
      "Basic Google search setup",
    ],
  },
  {
    icon: AppWindow,
    name: "Business Website",
    tagline: "A complete, professional website for a business ready to look established.",
    startingPrice: "₦120,000",
    billing: "one-off",
    bestFor: "Schools, churches, consultants and growing businesses replacing an outdated site.",
    includes: [
      "Multi-page website (e.g. Home, About, Services, Contact)",
      "Enquiry, admission or booking forms",
      "WhatsApp integration",
      "Google Business Profile setup help",
      "Basic search visibility setup",
    ],
    highlighted: true,
  },
  {
    icon: CalendarClock,
    name: "Visibility Care",
    tagline: "We keep your online presence current, so you can focus on running the business.",
    startingPrice: "₦25,000",
    billing: "monthly",
    bestFor: "Businesses that already have a website or page but struggle to keep it updated.",
    includes: [
      "Website updates and care",
      "An agreed number of social media designs each month",
      "Business profile updates",
      "Short monthly report",
    ],
  },
];

export type ProcessStep = { icon: LucideIcon; title: string; description: string };

export const processSteps: ProcessStep[] = [
  {
    icon: SearchCheck,
    title: "Free review",
    description: "We look at how customers find you today and share one or two practical improvements.",
  },
  {
    icon: FileSignature,
    title: "Clear written scope",
    description: "Deliverables, revisions, timeline and price agreed in writing. No surprises.",
  },
  {
    icon: HandCoins,
    title: "Deposit, then build",
    description: "Work starts after an agreed deposit. You see progress and give feedback along the way.",
  },
  {
    icon: Rocket,
    title: "Launch on your approval",
    description: "Nothing goes live until you've reviewed and approved it.",
  },
  {
    icon: MessageSquareText,
    title: "Ongoing care",
    description: "Optional monthly support keeps your site and profiles accurate and active.",
  },
];
