import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import ProjectTypeThumbnail from "../../components/illustrations/ProjectTypeThumbnail";
import {
  trainingProgram,
  differentiators,
  roadmapSteps,
  sampleProjects,
} from "../../data/training";

export const metadata: Metadata = {
  title: "Technology Training | Olmyn Technologies",
  description:
    "Practical, project-based web development training for beginners — live coding, small classes, and real portfolio projects.",
  alternates: { canonical: "/training" },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

const details: { label: string; value: string }[] = [
  { label: "Who it's for", value: trainingProgram.whoFor },
  { label: "Prerequisites", value: trainingProgram.prerequisites },
  { label: "Format", value: trainingProgram.format },
  { label: "Delivery", value: trainingProgram.delivery },
  { label: "Location", value: trainingProgram.location },
  { label: "Duration", value: trainingProgram.duration },
  { label: "Schedule", value: trainingProgram.schedule },
  { label: "Laptop requirement", value: trainingProgram.laptop },
  { label: "Tuition", value: trainingProgram.tuition },
  { label: "Payment options", value: trainingProgram.payment },
  { label: "Certificate", value: trainingProgram.certificate },
  { label: "Internship opportunities", value: trainingProgram.internships },
  { label: "Next cohort", value: trainingProgram.nextCohort },
];

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technology Education"
        title={trainingProgram.name}
        description={trainingProgram.intro}
      />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/enroll" className={`btn-primary text-center ${focusRing}`}>
              Join Our Training
            </Link>
            <Link href="/contact?reason=training" className={`btn-secondary text-center ${focusRing}`}>
              Ask About the Next Cohort
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="training-details-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-section)" }}>
        <Container>
          <h2 id="training-details-heading" className="text-2xl md:text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
            Program Details
          </h2>
          <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
            {details.map(({ label, value }) => (
              <div key={label} className="border-t pt-4" style={{ borderColor: "var(--border-default)" }}>
                <dt className="text-sm font-semibold" style={{ color: "var(--brand-heading)" }}>
                  {label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="why-choose-olmyn-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <h2 id="why-choose-olmyn-heading" className="text-2xl md:text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
            Why Learners Choose Olmyn
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map(({ title, description }) => (
              <div key={title} className="card p-6">
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="learning-roadmap-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-section)" }}>
        <Container>
          <h2 id="learning-roadmap-heading" className="text-2xl md:text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
            Your Learning Roadmap
          </h2>
          <ol className="mt-8 max-w-2xl list-none">
            {roadmapSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium"
                    style={{ backgroundColor: "var(--brand-cta)", color: "var(--color-white)" }}
                  >
                    {index + 1}
                  </span>
                  {index < roadmapSteps.length - 1 && (
                    <span aria-hidden="true" className="mt-2 w-0.5 flex-1" style={{ backgroundColor: "var(--border-default)" }} />
                  )}
                </div>
                <div className="pt-1.5">
                  <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="sample-projects-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <h2 id="sample-projects-heading" className="text-2xl md:text-3xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
            Projects You&apos;ll Build
          </h2>
          <p className="mt-3 max-w-2xl text-base" style={{ color: "var(--text-secondary)" }}>
            Example, practical builds you&apos;ll work on as part of the program.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sampleProjects.map((project) => (
              <div key={project.title} className="card overflow-hidden p-0">
                <ProjectTypeThumbnail type={project.visual} />
                <div className="p-6">
                  <span
                    className="inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide"
                    style={{ borderColor: "var(--border-default)", color: "var(--brand-cta)" }}
                  >
                    Sample learner project
                  </span>
                  <h3 className="mt-2 text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border px-2.5 py-1 text-xs font-medium"
                        style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="footer-navy py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[var(--text-on-footer)] text-3xl font-medium tracking-tight md:text-4xl">
              Ready to start learning?
            </h2>
            <p className="muted mt-4 text-base md:text-lg">
              Reach out and we&apos;ll walk you through the next steps.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/enroll"
                className={`inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-medium transition-opacity hover:opacity-90 ${focusRing}`}
                style={{ backgroundColor: "var(--color-white)", color: "var(--brand-heading)" }}
              >
                Join Our Training
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
