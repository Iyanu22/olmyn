import Link from "next/link";
import Container from "../ui/Container";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-footer)]";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="footer-navy py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <h2
            id="final-cta-heading"
            className="text-[var(--text-on-footer)] text-4xl font-medium tracking-tight md:text-5xl"
          >
            What do customers see when they search for you?
          </h2>
          <p className="muted mt-5 text-lg">
            We&apos;ll check and tell you what to fix. Free.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact?reason=visibility-review"
              className={`inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-medium transition-opacity hover:opacity-90 ${focusRing}`}
              style={{ backgroundColor: "var(--color-white)", color: "var(--brand-heading)" }}
            >
              Get a free review
            </Link>
            <Link
              href="#packages"
              className={`inline-flex items-center justify-center rounded-lg border border-white px-8 py-4 text-base font-medium text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              See prices
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
