import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import FounderSection from "../../components/sections/FounderSection";
import { pillars } from "../../data/pillars";
import { mission, vision, siteConfig } from "../../data/site";

export const metadata: Metadata = {
  title: "About Olmyn Technologies",
  description:
    "Olmyn Technologies is an emerging technology company providing practical technology education, user-focused digital solutions and creative design services.",
  alternates: { canonical: "/about" },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="An Emerging Technology Company"
        description={siteConfig.positioning}
      />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl" style={{ color: "var(--brand-heading)" }}>
              Why Olmyn Exists
            </h2>
            <p className="mt-4 text-base leading-relaxed md:text-lg" style={{ color: "var(--text-secondary)" }}>
              Olmyn Technologies was created to bring practical learning, product development and visual
              communication together in one place. We help beginners build useful technology skills while
              supporting individuals and growing businesses with responsive digital products and purposeful
              creative services — based in {siteConfig.location.display}.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  Our Mission
                </h3>
                <p className="mt-2 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {mission}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  Our Vision
                </h3>
                <p className="mt-2 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {vision}
                </p>
              </div>
            </div>

            <p className="mt-10 rounded-lg border p-5 text-sm leading-relaxed" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>
              Olmyn is an emerging company. We&apos;re building our track record project by project and
              cohort by cohort, and we&apos;re honest about being early in that journey.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="about-pillars-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-section)" }}>
        <Container>
          <h2 id="about-pillars-heading" className="text-2xl font-medium tracking-tight md:text-3xl" style={{ color: "var(--brand-heading)" }}>
            What We Do
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, description, cta, href }) => (
              <div key={title} className="card flex h-full flex-col p-6">
                <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-3 text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {description}
                </p>
                <Link
                  href={href}
                  className={`mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-medium hover:text-[var(--brand-cta-hover)] ${focusRing}`}
                  style={{ color: "var(--brand-cta)" }}
                >
                  {cta}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FounderSection variant="about" background="page" />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-section)" }}>
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl" style={{ color: "var(--brand-heading)" }}>
              Interested in working with us?
            </h2>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact" className={`btn-primary ${focusRing}`}>
                Book a Consultation
              </Link>
              <Link href="/enroll" className={`btn-secondary ${focusRing}`}>
                Join Our Training
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
