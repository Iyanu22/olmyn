import type { Metadata } from "next";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import ContactForm from "../../components/forms/ContactForm";
import { trainingProgram, roadmapSteps, sampleProjects } from "../../data/training";

export const metadata: Metadata = {
  title: "Enroll in Training | Olmyn Technologies",
  description:
    "Enroll in Olmyn Technologies' web development training — a practical, project-based program for beginners.",
  alternates: { canonical: "/enroll" },
};

const details: { label: string; value: string }[] = [
  { label: "Who it's for", value: trainingProgram.whoFor },
  { label: "Prerequisites", value: trainingProgram.prerequisites },
  { label: "Delivery method", value: trainingProgram.delivery },
  { label: "Location", value: trainingProgram.location },
  { label: "Schedule", value: trainingProgram.schedule },
  { label: "Duration", value: trainingProgram.duration },
  { label: "Laptop / device requirement", value: trainingProgram.laptop },
  { label: "Tuition", value: trainingProgram.tuition },
  { label: "Payment", value: trainingProgram.payment },
  { label: "Certificate", value: trainingProgram.certificate },
];

export default function EnrollPage() {
  return (
    <>
      <PageHeader
        eyebrow="Enrollment"
        title={trainingProgram.name}
        description="Fill in the form below to start a conversation about joining the next cohort. Enrollment is subject to confirmation."
      />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                Program Details
              </h2>
              <dl className="mt-6 flex flex-col gap-5">
                {details.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                      {label}
                    </dt>
                    <dd className="mt-1 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-10 text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                Curriculum Summary
              </h3>
              <ol className="mt-4 flex flex-col gap-2">
                {roadmapSteps.map((step, index) => (
                  <li key={step.title} className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {index + 1}. {step.title}
                  </li>
                ))}
              </ol>

              <h3 className="mt-10 text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                Expected Projects
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {sampleProjects.map((p) => p.title).join(" · ")}
              </p>

              <p className="mt-10 rounded-lg border p-4 text-sm leading-relaxed" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>
                {trainingProgram.internships}
              </p>
            </div>

            <div>
              <div className="card p-6 md:p-8">
                <h2 className="text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                  Start Your Enrollment
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {trainingProgram.nextCohort}
                </p>
                <div className="mt-6">
                  <ContactForm defaultReason="training" submitLabel="Send Enrollment Inquiry" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
