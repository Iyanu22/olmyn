export const trainingProgram = {
  name: "Web Development Training",
  intro:
    "A practical, project-based introduction to web development for people who want to build real skills, not just watch tutorials.",
  whoFor:
    "Beginners and career changers who want to learn practical, job-ready web development skills.",
  prerequisites: "No prior coding experience is required — we start from the basics.",
  format:
    "Live, instructor-led sessions with hands-on coding practice in every class, small class sizes, and direct code reviews.",
  delivery:
    "Program schedules and delivery format vary by cohort. Contact us for details about the current format.",
  location: "Lagos, Nigeria. Contact us to confirm the current cohort's delivery mode.",
  duration:
    "Program duration varies by learning track and cohort. Contact us for details about the next available class.",
  schedule: "Contact us for the current cohort's timetable.",
  laptop: "A personal laptop is required to take part in live coding sessions.",
  tuition: "Contact us to request current tuition information for the next cohort.",
  payment:
    "Flexible payment options may be available depending on the program. Contact us to discuss the available plan.",
  certificate: "Learners who complete the full program receive a Certificate of Completion.",
  internships:
    "Internship opportunities are not guaranteed. Where available, they depend on partner capacity and learner performance, and are not part of every cohort.",
  nextCohort: "Contact us to ask about the next available cohort start date.",
};

export type Differentiator = { title: string; description: string };

export const differentiators: Differentiator[] = [
  {
    title: "100% Practical Sessions",
    description: "Every class is hands-on — you build, you don't just watch.",
  },
  {
    title: "Live Coding with an Instructor",
    description: "Follow along in real time and ask questions as you go.",
  },
  {
    title: "Small Class Sizes",
    description: "Enough room for individual attention and real feedback.",
  },
  {
    title: "Build Portfolio Projects",
    description: "Leave with real work you can show employers and clients.",
  },
  {
    title: "Learn Modern Development Tools",
    description: "Work with the same stack and workflows used on the job.",
  },
  {
    title: "Career Guidance & Code Reviews",
    description: "Get direct feedback on your code and support on your job search.",
  },
];

export type RoadmapStep = { title: string; description: string };

export const roadmapSteps: RoadmapStep[] = [
  {
    title: "HTML & CSS Foundations",
    description: "Learn the building blocks of every website: structure and styling.",
  },
  {
    title: "Responsive Design",
    description: "Build layouts that adapt cleanly across phones, tablets, and desktops.",
  },
  {
    title: "JavaScript Fundamentals",
    description: "Add interactivity and logic to bring pages to life.",
  },
  {
    title: "React",
    description: "Build reusable, component-based user interfaces.",
  },
  {
    title: "Next.js",
    description: "Learn routing, rendering, and building full React applications.",
  },
  {
    title: "Working with Backend & Data (Firebase)",
    description: "Store, retrieve, and manage real application data.",
  },
  {
    title: "Deployment",
    description: "Ship your projects live so the world can use them.",
  },
  {
    title: "Portfolio Project",
    description: "Apply everything you've learned into a project you own.",
  },
  {
    title: "Certificate of Completion",
    description: "Finish with proof of the skills you've built.",
  },
];

import type { SampleProjectVisual } from "../components/illustrations/ProjectTypeThumbnail";

export type SampleProject = {
  title: string;
  description: string;
  tags: string[];
  visual: SampleProjectVisual;
};

export const sampleProjects: SampleProject[] = [
  {
    title: "Restaurant Website",
    description: "A responsive multi-page site with a menu, gallery, and reservation form.",
    tags: ["HTML & CSS", "Responsive Design", "JavaScript"],
    visual: "restaurant",
  },
  {
    title: "School Portal",
    description: "A portal for managing student records, grades, and announcements.",
    tags: ["React", "Next.js", "Firebase"],
    visual: "school",
  },
  {
    title: "Bank Dashboard (UI)",
    description: "A polished dashboard UI for account balances, transactions, and charts.",
    tags: ["React", "Tailwind CSS", "Data Visualization"],
    visual: "bank",
  },
  {
    title: "Inventory System",
    description: "A system for tracking stock levels, products, and orders.",
    tags: ["Next.js", "Firebase", "CRUD"],
    visual: "inventory",
  },
  {
    title: "Voting Platform",
    description: "A platform for creating polls and casting secure, one-time votes.",
    tags: ["React", "Firebase", "Real-Time Data"],
    visual: "voting",
  },
  {
    title: "E-commerce Store",
    description: "A storefront with product listings, a cart, and checkout flow.",
    tags: ["Next.js", "Firebase", "Payments"],
    visual: "ecommerce",
  },
];
