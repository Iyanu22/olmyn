import Link from "next/link";
import Container from "../ui/Container";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="footer-navy py-20 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="final-cta-heading"
            className="text-[var(--text-on-footer)] text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl"
          >
            Ready to Start Your Tech Journey?
          </h2>
          <p className="muted mt-5 text-base md:text-lg">
            Join the next Olmyn Technologies cohort and start building real
            projects from day one.
          </p>
          <div className="mt-10">
            <Link
              href="/enroll"
              className="inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--color-white)", color: "var(--brand-heading)" }}
            >
              Enroll Today
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
