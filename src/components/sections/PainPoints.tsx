import Container from "../ui/Container";
import { painPoints } from "../../data/segments";

export default function PainPoints() {
  return (
    <section aria-labelledby="pain-points-heading" className="py-20 md:py-28" style={{ backgroundColor: "var(--bg-page)" }}>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest" style={{ color: "var(--brand-cta)" }}>
              Sound familiar?
            </p>
            <h2
              id="pain-points-heading"
              className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
              style={{ color: "var(--brand-heading)" }}
            >
              Good businesses lose customers to a weak online presence
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
              Most customers check you out online before they call, visit or pay. If they can&apos;t quickly
              see what you offer and how to reach you, they move on to someone they can.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {painPoints.map(({ problem, detail }) => (
              <li key={problem} className="card p-5">
                <h3 className="text-base font-medium" style={{ color: "var(--brand-heading)" }}>
                  {problem}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
