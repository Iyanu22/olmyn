import Container from "../ui/Container";
import { segments } from "../../data/segments";

export default function Segments() {
  return (
    <section aria-labelledby="segments-heading" className="py-16 md:py-24" style={{ backgroundColor: "var(--bg-page)" }}>
      <Container>
        <h2 id="segments-heading" className="text-3xl font-medium tracking-tight md:text-4xl" style={{ color: "var(--brand-heading)" }}>
          Put your website to work
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map(({ icon: Icon, name, outcome }) => (
            <li key={name} className="flex gap-4">
              <Icon size={26} className="mt-0.5 shrink-0" style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {name}
                </h3>
                <p className="text-base" style={{ color: "var(--text-secondary)" }}>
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
