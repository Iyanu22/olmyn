import {
  Briefcase,
  Church,
  School,
  ShoppingBag,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export type Segment = {
  icon: LucideIcon;
  name: string;
  /** What a typical finished project looks like for this kind of business. */
  outcome: string;
};

export const segments: Segment[] = [
  {
    icon: School,
    name: "Schools & tutorial centres",
    outcome: "A website parents trust, with admission information and an online enquiry form.",
  },
  {
    icon: Church,
    name: "Churches & ministries",
    outcome: "Service times, events and giving details in one place members and visitors can find.",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurants & food businesses",
    outcome: "A website with a digital menu, location and a direct line for orders and reservations.",
  },
  {
    icon: Briefcase,
    name: "Consultants & professionals",
    outcome: "A professional website that explains your services, with an easy way to book a call.",
  },
  {
    icon: ShoppingBag,
    name: "Instagram & WhatsApp sellers",
    outcome: "A simple online catalogue that answers common questions before customers message you.",
  },
  {
    icon: Store,
    name: "Local shops & service businesses",
    outcome: "Clear opening hours, directions and contact details on Google and your own site.",
  },
];

export type PainPoint = { problem: string; detail: string };

export const painPoints: PainPoint[] = [
  {
    problem: "Customers can't find you",
    detail: "When people search for your business on Google, they find an old page, a competitor, or nothing at all.",
  },
  {
    problem: "You answer the same questions all day",
    detail: "Prices, location, opening hours. The information isn't anywhere a customer can look it up.",
  },
  {
    problem: "Your online presence looks out of date",
    detail: "An old website or an inactive page makes a good business look less trustworthy than it is.",
  },
  {
    problem: "Enquiries get lost",
    detail: "Messages arrive across DMs, calls and WhatsApp, and some people never get a reply.",
  },
];
