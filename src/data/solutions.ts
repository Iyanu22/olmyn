import { work, type WorkImage } from "./work";

export type ServicePage = {
  slug: string;
  name: string;
  /** Matches an option in the enquiry form's "service" field. */
  service: string;
  title: string;
  intro: string;
  offers: { name: string; detail: string }[];
  /** One line for the home page. */
  summary: string;
  /** Real work for the top of the page, the most relevant first. Without any, the page shows the workflow diagram. */
  work: WorkImage[];
  description: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "websites",
    name: "Website Development",
    service: "Website development",
    title: "A website that helps customers find you and get in touch",
    intro:
      "Customers check online before they call, visit or pay. We build responsive websites that explain what you offer and make it easy to contact you.",
    offers: [
      { name: "Business websites", detail: "Your services, prices, location and contact details in one place customers can trust." },
      { name: "School websites", detail: "Admission information, fees and an enquiry form parents can use from their phones." },
      { name: "Landing pages", detail: "One focused page for a single campaign, service or event." },
      { name: "Website maintenance", detail: "Regular updates, so your site never shows last year's information." },
    ],
    summary: "Be easy to find online, and easy to contact.",
    work: [work("tiebreak"), work("wiyanos"), work("olpaid")],
    description: "Responsive business, school and landing-page websites for Nigerian businesses, with clear starting prices.",
  },
  {
    slug: "business-applications",
    name: "Business Applications",
    service: "Custom web application",
    title: "Software built around how your business works",
    intro:
      "When spreadsheets and notebooks stop keeping up, we build web applications that fit your process instead of forcing you into someone else's.",
    offers: [
      { name: "Record keeping", detail: "Customers, orders, stock or payments in one searchable place." },
      { name: "Staff tools", detail: "Dashboards and portals that show each person what they need to do their job." },
      { name: "Online requests", detail: "Bookings, applications and approvals without the paper forms." },
      { name: "Integrations", detail: "Connections to the tools you already use, where they allow it." },
    ],
    summary: "Replace spreadsheets and paper with one system.",
    work: [
      work("olpaid", { src: "/olpaid/ledger-wide.webp", alt: "Olpaid's student ledger, listing each student's bill, payments and balance" }),
      work("castvote"),
      work("bookshelf"),
    ],
    description: "Custom web applications that replace spreadsheets and paper with tools built around your business process.",
  },
  {
    slug: "branding-visibility",
    name: "Branding & Visibility",
    service: "Branding and graphic design",
    title: "Be recognised, and be easy to find",
    intro:
      "We design a consistent look for your business and set up the places customers search for you, so people remember your name and can reach you.",
    offers: [
      { name: "Brand identity", detail: "Logo, colours and type, with simple rules for using them." },
      { name: "Graphic design", detail: "Flyers, banners, presentations and social media designs that match your brand." },
      { name: "Digital visibility", detail: "Your Google, social media and WhatsApp Business profiles, complete and consistent." },
      { name: "Social media support", detail: "An agreed number of designs each month, so your pages stay active." },
    ],
    summary: "Look consistent, so customers remember you.",
    work: [work("olmyn-brand"), work("olpaid-brand"), work("olpaid-graphic")],
    description: "Brand identity, graphic design and online visibility that help Nigerian businesses look consistent and get found.",
  },
  {
    slug: "automation",
    name: "AI & Automation",
    service: "AI and workflow automation",
    title: "Spend less time on repetitive work",
    intro:
      "If your team copies, calculates or types the same thing every day, some of that can be automated. We start with one task and make sure it works reliably.",
    offers: [
      { name: "Enquiries and follow-ups", detail: "New enquiries recorded and assigned, so none are forgotten." },
      { name: "Messages and documents", detail: "Replies, receipts and reminders prepared from your own records." },
      { name: "Reports", detail: "Regular figures put together without copying between spreadsheets." },
      { name: "AI assistance", detail: "Help with drafting, sorting and summarising, with a person checking the result." },
    ],
    summary: "Spend less time on repetitive tasks.",
    work: [],
    description: "Practical AI and workflow automation that reduces repetitive work for small businesses and organisations.",
  },
];

/** The six services, described by what the business gets. */
export const services: { name: string; outcome: string; href: string }[] = [
  {
    name: "Website Development",
    outcome: "Create a professional online presence that helps customers discover your business and understand what you offer.",
    href: "/solutions/websites",
  },
  {
    name: "Landing Pages",
    outcome: "Give one campaign, service or event its own page, with one clear next step.",
    href: "/solutions/websites",
  },
  {
    name: "Custom Web Applications",
    outcome: "Digitise everyday business processes with practical web applications designed around your operations.",
    href: "/solutions/business-applications",
  },
  {
    name: "Branding and Graphic Design",
    outcome: "Build a recognisable brand that earns customer confidence.",
    href: "/solutions/branding-visibility",
  },
  {
    name: "Digital Visibility",
    outcome: "Show up where customers look, with the same correct details everywhere.",
    href: "/solutions/branding-visibility",
  },
  {
    name: "AI and Workflow Automation",
    outcome: "Reduce repetitive work and improve business workflows through practical automation.",
    href: "/solutions/automation",
  },
];
