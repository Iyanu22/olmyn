export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** Who owns the work. Always shown, so a team project is never mistaken for an Olmyn product. */
  classification: string;
  summary: string;
  /** The founder's part in it. */
  role: string;
  achievement?: string;
  technologies: string[];
  image: { src: string; alt: string };
  /** Where "View Project" goes. */
  url: string;
  /** The project's page on this site, when it isn't /projects/<slug>. */
  href?: string;
  /** Text for the page at /projects/<slug>. */
  story?: { problem: string; solution: string; highlights: string[]; credit: string };
};

/** The Projects section, in order. The first is the flagship and gets the largest card. */
export const projects: Project[] = [
  {
    slug: "olpaid",
    name: "Olpaid",
    kind: "School fee management",
    classification: "Olmyn-owned product",
    summary:
      "A school fee management application designed for Nigerian private schools and tutorial centres. It helps them manage student records, import spreadsheets, record payments, generate receipts and monitor outstanding fees.",
    role: "Product owner and sole engineer",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
    image: { src: "/projects/olpaid-website.webp", alt: "Olpaid's website with the headline Every naira, accounted for" },
    url: "https://demo.olpaid.com",
    href: "/products/olpaid",
  },
  {
    slug: "wiyanos",
    name: "Wiyanos",
    kind: "Multilingual service matching",
    classification: "Collaborative hackathon project",
    summary: "A multilingual semantic matching platform designed to improve connections and service discovery within Nigeria's informal economy.",
    role: "Frontend developer, responsible for UI implementation and responsive design",
    achievement: "Third place",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Ahnlich"],
    image: { src: "/projects/wiyanos.webp", alt: "Wiyanos home page with the headline Find skilled help. In your own words." },
    url: "https://wiyanos.vercel.app",
    story: {
      problem: "People describe the same job in different words and languages, so a keyword search often misses the right person for the work.",
      solution: "People say or type what they need, and workers describe what they do. Wiyanos matches them by meaning instead of exact words.",
      highlights: ["Works in Pidgin, Yoruba, Hausa and English", "Accepts voice or text", "Matches requests by meaning"],
      credit: "Built by a team of three. Olmyn's founder was a frontend developer on the team, responsible for UI implementation and responsive design. It placed third in the hackathon.",
    },
  },
  {
    slug: "castvote",
    name: "CastVote",
    kind: "Team retrospectives",
    classification: "Independent product experiment",
    summary: "A real-time retrospective platform that enables distributed teams to reflect, vote, share feedback and collaborate during review sessions.",
    role: "Solo product designer and developer",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    image: { src: "/projects/castvote.webp", alt: "CastVote's home page with a sample team board sorted into went well, to improve and ideas" },
    url: "https://cast-vote-one.vercel.app",
    story: {
      problem: "Teams that work apart need one place to look back on a piece of work, and a fair way to choose what to talk about.",
      solution: "Everyone adds their thoughts to a shared board, votes, then discusses the top points. Updates appear for the whole team as they happen.",
      highlights: ["Shared boards that update live", "Voting to choose what to discuss", "An archive of past sessions"],
      credit: "Designed and developed by Olmyn's founder working alone.",
    },
  },
];

export const projectsWithPages = projects.filter((project) => project.story);
