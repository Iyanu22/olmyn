import { GraduationCap, Code2, Palette, type LucideIcon } from "lucide-react";

export type Pillar = {
  icon: LucideIcon;
  visual: "education" | "solutions" | "creative";
  title: string;
  description: string;
  cta: string;
  href: string;
};

export const pillars: Pillar[] = [
  {
    icon: GraduationCap,
    visual: "education",
    title: "Technology Education",
    description:
      "Practical, project-based training that helps beginners develop useful technology and digital skills.",
    cta: "Explore Training",
    href: "/training",
  },
  {
    icon: Code2,
    visual: "solutions",
    title: "Digital Solutions",
    description:
      "Responsive websites and user-focused digital products designed around real individual and business needs.",
    cta: "View Digital Solutions",
    href: "/solutions#digital-solutions",
  },
  {
    icon: Palette,
    visual: "creative",
    title: "Creative Services",
    description:
      "Purposeful graphic and visual designs that help individuals and growing brands communicate clearly and professionally.",
    cta: "Explore Creative Services",
    href: "/solutions#creative-services",
  },
];
