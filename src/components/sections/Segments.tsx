import Container from "../ui/Container";
import { segments } from "../../data/segments";

export default function Segments() {
  return (
    <section aria-labelledby="segments-heading" className="py-20 md:py-28" style={{ backgroundColor: "var(--bg-page)" }}>
      <Container>
        <div className="max-w-2xl">
          <h2
            id="segments-heading"
            className="text-3xl font-medium tracking-tight md:text-4xl"
            style={{ color: "var(--brand-heading)" }}
          >
            Built for the businesses we know
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            We help Nigerian small businesses move from scattered pages and DMs to an organised, trustworthy
            online presence.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map(({ icon: Icon, name, outcome }) => (
            <li key={name} className="card flex gap-4 p-5">
              <div
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: "var(--bg-hover)" }}
              >
                <Icon size={20} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-medium" style={{ color: "var(--brand-heading)" }}>
                  {name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {outcome}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
