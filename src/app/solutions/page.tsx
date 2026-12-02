import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import { digitalSolutions, creativeServices } from "../../data/services";

export const metadata: Metadata = {
  title: "Digital Solutions & Creative Services | Olmyn Technologies",
  description:
    "Responsive websites, web applications and business platforms, plus purposeful graphic design and creative services for individuals and growing businesses.",
  alternates: { canonical: "/solutions" },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Digital Solutions & Creative Services"
        description="We build responsive digital products and create purposeful visual designs — both built around what you're actually trying to accomplish."
      />

      <section
        id="digital-solutions"
        aria-labelledby="digital-solutions-heading"
        className="scroll-mt-24 py-16 md:py-20"
        style={{ backgroundColor: "var(--bg-page)" }}
      >
        <Container>
          <div className="max-w-2xl">
            <h2 id="digital-solutions-heading" className="text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
              Digital Solutions
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
              Websites, applications and platforms built around real individual and business needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {digitalSolutions.map(({ icon: Icon, title, problem, audience, outcome }) => (
              <div key={title} className="card flex h-full flex-col p-6">
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "var(--bg-hover)" }}
                >
                  <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {problem}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                  Who it&apos;s for
                </p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {audience}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                  Outcome
                </p>
                <p className="mt-1 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {outcome}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/contact?reason=digital-solutions" className={`btn-primary ${focusRing}`}>
              Discuss Your Project
            </Link>
          </div>
        </Container>
      </section>

      <section
        id="creative-services"
        aria-labelledby="creative-services-heading"
        className="scroll-mt-24 py-16 md:py-20"
        style={{ backgroundColor: "var(--bg-section)" }}
      >
        <Container>
          <div className="max-w-2xl">
            <h2 id="creative-services-heading" className="text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
              Clear Visual Communication for Growing Brands
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
              We create thoughtful digital and promotional designs that help individuals and businesses
              present their ideas professionally and communicate with the right audience.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {creativeServices.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card p-6">
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "var(--bg-hover)" }}
                >
                  <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
              Design Sample
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              A promotional flyer designed as part of the PickupLogistics project.
            </p>
            <div className="mt-5 max-w-sm overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border-default)" }}>
              <Image
                src="/projects/Flyer.jpg"
                alt="PickUp Logistics promotional flyer designed by Olmyn Technologies"
                width={1264}
                height={1795}
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="mt-10">
            <Link href="/contact?reason=creative" className={`btn-primary ${focusRing}`}>
              Request a Design
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
