import {
  AppWindow,
  Boxes,
  Puzzle,
  ServerCog,
  Image as ImageIcon,
  FileImage,
  Presentation as PresentationIcon,
  LayoutTemplate,
  Megaphone,
  Palette,
  type LucideIcon,
} from "lucide-react";

export type DigitalSolution = {
  icon: LucideIcon;
  title: string;
  problem: string;
  audience: string;
  outcome: string;
};

export const digitalSolutions: DigitalSolution[] = [
  {
    icon: AppWindow,
    title: "Responsive Website Development",
    problem: "You need a professional online presence that works well on any device.",
    audience: "Individuals, small businesses, and organizations getting online for the first time or replacing an outdated site.",
    outcome: "A responsive, fast-loading website that represents you clearly and works for your visitors on any screen.",
  },
  {
    icon: ServerCog,
    title: "Web Application Development",
    problem: "Off-the-shelf tools don't match how your business actually works.",
    audience: "Businesses that need a custom dashboard, portal, or internal tool built around their own workflow.",
    outcome: "A working application built around your process, not a generic template.",
  },
  {
    icon: Boxes,
    title: "Business & Logistics Platforms",
    problem: "Tracking inventory, deliveries, or day-to-day operations across spreadsheets and messages is error-prone.",
    audience: "Operations-heavy businesses that need a single place to manage stock, orders, or logistics.",
    outcome: "One platform to track what's happening in your business in real time.",
  },
  {
    icon: Puzzle,
    title: "System Integration & Technical Consultation",
    problem: "You're not sure which tools, platforms, or technical approach is right for your project.",
    audience: "Founders and teams who need an honest technical opinion before committing to a build.",
    outcome: "A clear, practical recommendation for your next technical step.",
  },
];

export type CreativeService = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const creativeServices: CreativeService[] = [
  {
    icon: ImageIcon,
    title: "Social Media Graphics",
    description: "Clear, on-brand graphics for the platforms your audience actually uses.",
  },
  {
    icon: FileImage,
    title: "Business Banners & Flyers",
    description: "Print-ready banners and flyers for promotions, events, and announcements.",
  },
  {
    icon: Megaphone,
    title: "Promotional Materials",
    description: "Visual materials that help a launch, offer, or event get noticed.",
  },
  {
    icon: PresentationIcon,
    title: "Presentation Design",
    description: "Clean, professional slide decks for pitches, reports, and proposals.",
  },
  {
    icon: LayoutTemplate,
    title: "Website Interface Design",
    description: "Interface and layout design for websites and digital products before they're built.",
  },
  {
    icon: Palette,
    title: "Brand Communication Materials",
    description: "Visual assets that help a brand present its ideas consistently and professionally.",
  },
];
