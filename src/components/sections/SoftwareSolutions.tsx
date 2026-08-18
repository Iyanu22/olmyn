import { AppWindow, Boxes, Puzzle, ServerCog, type LucideIcon } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";

type Solution = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const solutions: Solution[] = [
  {
    icon: AppWindow,
    title: "Web Application Development",
    description: "Custom web apps and dashboards built around how your business actually works.",
  },
  {
    icon: ServerCog,
    title: "Secure Backend & API Systems",
    description: "Reliable backend infrastructure and APIs that your products can depend on.",
  },
  {
    icon: Boxes,
    title: "Business & Logistics Platforms",
    description: "Internal tools for inventory, operations, and day-to-day business workflows.",
  },
  {
    icon: Puzzle,
    title: "System Integration & Consulting",
    description: "Connecting your existing tools and advising on the right technical approach.",
  },
];

export default function SoftwareSolutions() {
  return (
    <section
      aria-labelledby="software-solutions-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="software-solutions-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Software Solutions
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            Beyond training, Olmyn Technologies builds real software for real businesses.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {solutions.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card p-6">
              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: "var(--bg-hover)" }}
              >
                <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)]"
            style={{ color: "var(--brand-cta)" }}
          >
            Have a project in mind? Let&apos;s talk
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
