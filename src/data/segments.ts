import { Briefcase, Church, School, ShoppingBag, Store, UtensilsCrossed, type LucideIcon } from "lucide-react";

export type Segment = { icon: LucideIcon; name: string; outcome: string };

export const segments: Segment[] = [
  { icon: School, name: "Schools", outcome: "Take admission enquiries online" },
  { icon: UtensilsCrossed, name: "Restaurants", outcome: "Show your menu, get WhatsApp orders" },
  { icon: ShoppingBag, name: "Instagram sellers", outcome: "Show every product and price" },
  { icon: Briefcase, name: "Consultants", outcome: "Let clients book a call" },
  { icon: Church, name: "Churches", outcome: "Share service times and events" },
  { icon: Store, name: "Local shops", outcome: "Show opening hours and directions" },
];
