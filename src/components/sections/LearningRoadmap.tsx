import Container from "../ui/Container";

type Step = {
  title: string;
  description: string;
};

const steps: Step[] = [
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

export default function LearningRoadmap() {
  return (
    <section
      aria-labelledby="learning-roadmap-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="learning-roadmap-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Your Learning Roadmap
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            A clear, step-by-step path from your first line of code to a finished portfolio.
          </p>
        </div>

        <ol className="mt-12 max-w-2xl list-none">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
              <div className="flex flex-col items-center">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium"
                  style={{ backgroundColor: "var(--brand-cta)", color: "var(--color-white)" }}
                >
                  {index + 1}
                </span>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-2 w-0.5 flex-1"
                    style={{ backgroundColor: "var(--border-default)" }}
                  />
                )}
              </div>
              <div className="pt-1.5">
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
