import type { Metadata } from "next";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import ContactForm from "../../components/forms/ContactForm";
import { contactReasons, siteConfig } from "../../data/site";

export const metadata: Metadata = {
  title: "Contact Olmyn Technologies",
  description:
    "Tell us about your technology training, digital solutions, or creative design inquiry and we'll follow up.",
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ reason?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { reason } = await searchParams;
  const defaultReason = contactReasons.some((r) => r.value === reason)
    ? (reason as (typeof contactReasons)[number]["value"])
    : "general";

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk About Your Project"
        description="Tell us about your technology training, digital solutions, or creative design inquiry and we'll follow up."
      />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 className="text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                Reach Us Directly
              </h2>
              <dl className="mt-6 flex flex-col gap-5">
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="text-base font-medium hover:text-[var(--brand-cta-hover)]"
                      style={{ color: "var(--brand-cta)" }}
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                    Location
                  </dt>
                  <dd className="mt-1 text-base" style={{ color: "var(--text-secondary)" }}>
                    {siteConfig.location.display}
                  </dd>
                </div>
              </dl>
              <p className="mt-8 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Prefer to fill out a form? Use the form and we&apos;ll get back to you by email.
              </p>
            </div>

            <div className="card p-6 md:p-8">
              <ContactForm defaultReason={defaultReason} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
