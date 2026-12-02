import Link from "next/link";
import Container from "../ui/Container";
import FinalCTAVisual from "../illustrations/FinalCTAVisual";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-footer)]";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="footer-navy py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_220px] lg:gap-16">
          <div className="text-center lg:text-left">
            <h2
              id="final-cta-heading"
              className="text-[var(--text-on-footer)] text-4xl font-medium tracking-tight md:text-5xl"
            >
              Let&apos;s make your business easier to find
            </h2>
            <p className="muted mx-auto mt-5 max-w-xl text-base md:text-lg lg:mx-0">
              Tell us about your business. We&apos;ll review how customers find you online today and share a
              few practical improvements, free and with no obligation.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/contact?reason=visibility-review"
                className={`inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-medium transition-opacity hover:opacity-90 ${focusRing}`}
                style={{ backgroundColor: "var(--color-white)", color: "var(--brand-heading)" }}
              >
                Get a Free Review
              </Link>
              <Link
                href="#packages"
                className={`inline-flex items-center justify-center rounded-lg border border-white px-8 py-4 text-base font-medium text-white transition-colors hover:bg-white/10 ${focusRing}`}
              >
                See Packages
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <FinalCTAVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
