export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** Who did the work. Shown on every card so team projects are never presented as Olmyn's alone. */
  credit: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  role?: string;
  image?: { src: string; alt: string };
  liveUrl?: string;
  /** Where the card links, when the project has a page of its own elsewhere. */
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "olpaid",
    name: "Olpaid",
    kind: "School fee software",
    credit: "Olmyn product",
    summary: "Fee records, receipts and balances for schools and tutorial centres.",
    problem: "",
    solution: "",
    highlights: [],
    image: { src: "/olpaid/dashboard.webp", alt: "Olpaid's fee overview dashboard" },
    href: "/products/olpaid",
  },
  {
    slug: "wiyanos",
    name: "WIYANOS",
    kind: "AI service matching",
    credit: "Team project",
    summary: "Finds skilled workers from a description in Pidgin, Yoruba, Hausa or English.",
    problem:
      "People describe the same job in different words and languages, so a keyword search often misses the right person for the work.",
    solution:
      "People say or type what they need, and workers describe what they do. WIYANOS matches them by meaning instead of exact words.",
    highlights: ["Works in Pidgin, Yoruba, Hausa and English", "Accepts voice or text", "Matches requests by meaning"],
    role: "Built by a three-person team for the ArchSaint Nexus Cohort Hackathon 2026. Olmyn's founder contributed product thinking and prototype development.",
    image: { src: "/projects/wiyanos.webp", alt: "WIYANOS home page with the headline Find skilled help. In your own words." },
    liveUrl: "https://wiyanos.vercel.app",
  },
  {
    slug: "pickup-logistics",
    name: "PickupLogistics",
    kind: "Logistics platform",
    credit: "Team project",
    summary: "Separate sign-up and dashboards for customers, drivers and administrators.",
    problem:
      "A logistics platform serves three kinds of people. Each needs their own way to sign up, their own screens and access to nothing else.",
    solution:
      "Each role has its own verified sign-up and dashboard, and card payments show a clear message whatever the outcome.",
    highlights: ["Separate access for customers, drivers and administrators", "One-time codes at sign-up", "Card payments through Stripe", "Driver dashboard for jobs and delivery history"],
    role: "Olmyn's founder worked on the sign-up flows, driver dashboard and payments within an existing team, through ArchSaint Nexus. Olmyn did not build the whole platform.",
    image: { src: "/projects/pickup-logistics.webp", alt: "PickupLogistics sign-up page offering rider and customer accounts" },
  },
  {
    slug: "castvote",
    name: "CastVote",
    kind: "Team collaboration app",
    credit: "Founder's project",
    summary: "Helps teams review their work, vote on what matters and discuss it together.",
    problem: "Teams that work apart need one place to look back on a piece of work, and a fair way to choose what to talk about.",
    solution: "Everyone adds their thoughts to a shared board, votes, then discusses the top points. Updates appear for the whole team as they happen.",
    highlights: ["Shared boards that update live", "Voting to choose what to discuss", "An archive of past sessions"],
    role: "Designed and built by Olmyn's founder.",
    image: { src: "/projects/castvote.webp", alt: "CastVote's list of live and archived team sessions" },
  },
];
