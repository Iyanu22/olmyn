import {
  ClipboardCheck,
  FolderKanban,
  Hammer,
  Presentation,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Container from "../ui/Container";

type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const differentiators: Differentiator[] = [
  {
    icon: Hammer,
    title: "100% Practical Sessions",
    description: "Every class is hands-on — you build, you don't just watch.",
  },
  {
    icon: Presentation,
    title: "Live Coding with an Instructor",
    description: "Follow along in real time and ask questions as you go.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "Enough room for individual attention and real feedback.",
  },
  {
    icon: FolderKanban,
    title: "Build 6–10 Portfolio Projects",
    description: "Leave with real work you can show employers and clients.",
  },
  {
    icon: Wrench,
    title: "Learn Modern Development Tools",
    description: "Work with the same stack and workflows used on the job.",
  },
  {
    icon: ClipboardCheck,
    title: "Career Guidance & Code Reviews",
    description: "Get direct feedback on your code and support on your job search.",
  },
];

export default function WhyChooseOlmyn() {
  return (
    <section
      aria-labelledby="why-choose-olmyn-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="why-choose-olmyn-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Why Learners Choose Olmyn
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            A hands-on approach built around real practice, real feedback, and real projects.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card p-6">
              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: "var(--bg-hover)" }}
              >
                <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} />
              </div>
              <h3
                className="text-lg font-medium"
                style={{ color: "var(--brand-heading)" }}
              >
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
