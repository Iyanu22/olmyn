import { Check } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";
import { packages } from "../../data/packages";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function Packages() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="scroll-mt-24 py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="packages-heading"
            className="text-3xl font-medium tracking-tight md:text-4xl"
            style={{ color: "var(--brand-heading)" }}
          >
            Simple packages, clear prices
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            Start with what your business needs now. Every package is scoped in writing, so you know exactly
            what you&apos;re getting before you pay a deposit.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map(({ icon: Icon, name, tagline, startingPrice, billing, bestFor, includes, highlighted }) => (
            <article
              key={name}
              className="card relative flex h-full flex-col p-6"
              style={highlighted ? { borderColor: "var(--brand-cta)", boxShadow: "0 20px 45px -24px rgba(0,105,223,0.45)" } : undefined}
            >
              {highlighted && (
                <span
                  className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-medium text-white"
                  style={{ backgroundColor: "var(--brand-cta)" }}
                >
                  Most popular
                </span>
              )}

              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--bg-hover)" }}>
                <Icon size={20} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                {name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {tagline}
              </p>

              <p className="mt-5" style={{ color: "var(--brand-heading)" }}>
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  From{" "}
                </span>
                <span className="text-3xl font-semibold tracking-tight">{startingPrice}</span>
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {billing === "monthly" ? " / month" : " one-off"}
                </span>
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm" style={{ color: "var(--text-primary)" }}>
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: "var(--brand-cta)" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t pt-4 text-sm" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>
                <span className="font-medium" style={{ color: "var(--brand-heading)" }}>
                  Best for:{" "}
                </span>
                {bestFor}
              </p>

              <Link
                href={`/contact?reason=${billing === "monthly" ? "visibility-care" : "digital-solutions"}`}
                className={`${highlighted ? "btn-primary" : "btn-secondary"} mt-6 text-center ${focusRing}`}
              >
                Ask about {name}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Prices are starting points for the scope described. Your final quote depends on your content, number
          of pages and features. Domain, hosting and other third-party costs are listed separately. Need
          something custom, such as a booking system, a school portal or workflow automation?{" "}
          <Link href="/solutions" className="font-medium hover:text-[var(--brand-cta-hover)]" style={{ color: "var(--brand-cta)" }}>
            See all solutions
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
