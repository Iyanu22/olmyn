import Container from "../ui/Container";
import { processSteps } from "../../data/packages";

export default function ProcessTimeline() {
  return (
    <section aria-labelledby="process-heading" className="py-16 md:py-24" style={{ backgroundColor: "var(--bg-section)" }}>
      <Container>
        <h2 id="process-heading" className="text-3xl font-medium tracking-tight md:text-4xl" style={{ color: "var(--brand-heading)" }}>
          Live in three steps
        </h2>

        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {processSteps.map(({ icon: Icon, title, description }, index) => (
            <li key={title}>
              <Icon size={28} aria-hidden="true" strokeWidth={1.75} style={{ color: "var(--brand-cta)" }} />
              <h3 className="mt-4 text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                {index + 1}. {title}
              </h3>
              <p className="mt-1 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
