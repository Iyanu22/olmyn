import { Check } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";
import { packages } from "../../data/packages";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-heading" className="scroll-mt-20 py-16 md:py-24" style={{ backgroundColor: "var(--bg-section)" }}>
      <Container>
        <h2 id="packages-heading" className="text-3xl font-medium tracking-tight md:text-4xl" style={{ color: "var(--brand-heading)" }}>
          Which one sounds like you?
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map(({ name, situation, startingPrice, billing, includes, cta, contactReason, highlighted }) => (
            <article key={name} className="card flex flex-col p-6 md:p-7" style={highlighted ? { borderColor: "var(--brand-cta)" } : undefined}>
              <p className="text-xl font-medium leading-snug" style={{ color: "var(--brand-heading)" }}>
                {situation}
              </p>
              <h3 className="mt-5 text-base font-medium" style={{ color: "var(--text-secondary)" }}>
                {name}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                from{" "}
                <span className="text-3xl font-semibold tracking-tight" style={{ color: "var(--brand-heading)" }}>
                  {startingPrice}
                </span>
                {billing === "monthly" && " / month"}
              </p>

              <ul className="mb-7 mt-5 flex flex-1 flex-col gap-2.5">
                {includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-base">
                    <Check size={18} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--brand-cta)" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link href={`/contact?reason=${contactReason}`} className={`${highlighted ? "btn-primary" : "btn-secondary"} text-center ${focusRing}`}>
                {cta}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm" style={{ color: "var(--text-secondary)" }}>
          Domain and hosting are billed separately.
        </p>
      </Container>
    </section>
  );
}
