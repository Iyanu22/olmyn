import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Container from "../../../components/ui/Container";
import ProjectPreview from "../../../components/illustrations/ProjectPreview";
import { getProjectBySlug, projects } from "../../../data/projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.name} | Olmyn Technologies`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

export default async function ProjectCaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasChallenge = project.challenge.headline !== "Coming soon.";
  const hasApproach = project.approach.headline !== "Coming soon.";
  const hasOutcome = project.outcome.body !== "Coming soon.";

  return (
    <>
      <section
        className="py-16 md:py-20"
        style={{ background: "linear-gradient(180deg, var(--hero-gradient-start) 0%, var(--hero-gradient-mid) 100%)" }}
      >
        <Container>
          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 rounded-sm text-sm font-medium text-white/70 transition-colors hover:text-white ${focusRing}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium uppercase tracking-widest text-white/70">{project.category}</span>
            <span className="rounded-full border border-white/25 px-2 py-0.5 text-xs font-medium text-white/80">
              {project.attribution}
            </span>
          </div>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-white md:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{project.summary}</p>

          {project.roleNote && (
            <p className="mt-4 max-w-2xl rounded-lg border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-white/80">
              {project.roleNote}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-[var(--brand-heading)] transition-opacity hover:opacity-90 ${focusRing}`}
              >
                <ExternalLink size={16} aria-hidden="true" />
                View Live
              </Link>
            )}
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 ${focusRing}`}
              >
                <FaGithub size={16} aria-hidden="true" />
                View Repository
              </Link>
            )}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <ProjectPreview project={project} variant="standalone" className="max-h-96" />

          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>Year</dt>
              <dd className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>{project.year}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>Client</dt>
              <dd className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>{project.client}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>Timeline</dt>
              <dd className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>{project.timeline}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>Status</dt>
              <dd className="mt-1 text-sm capitalize" style={{ color: "var(--text-secondary)" }}>{project.status}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border px-2.5 py-1 text-xs font-medium"
                style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}
              >
                {tech}
              </span>
            ))}
          </div>

          {hasChallenge && (
            <div className="mt-12">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
                {project.challenge.headline}
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {project.challenge.body}
              </p>
            </div>
          )}

          {hasApproach && (
            <div className="mt-10">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
                {project.approach.headline}
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {project.approach.body}
              </p>
            </div>
          )}

          {project.features.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
                Features
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {project.features.map((feature) => (
                  <li key={feature} className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasOutcome && (
            <div className="mt-10">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
                Outcome
              </h2>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {project.outcome.body}
              </p>
              {project.outcome.metrics.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {project.outcome.metrics.map((metric) => (
                    <div key={metric.label} className="card p-5">
                      <p className="text-2xl font-medium" style={{ color: "var(--brand-heading)" }}>
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
