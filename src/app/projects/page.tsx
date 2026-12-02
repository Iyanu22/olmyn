import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Container from "../../components/ui/Container";
import ProjectPreview from "../../components/illustrations/ProjectPreview";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Selected Work | Olmyn Technologies",
  description:
    "Selected projects demonstrating experience across frontend engineering, digital products and emerging technology solutions.",
  alternates: { canonical: "/projects" },
};

function getCategoryLabel(category: string) {
  return category.split(" — ")[0];
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Selected Work"
        description="Selected projects demonstrating experience across frontend engineering, digital products and emerging technology solutions."
      />

      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.slug} className="card overflow-hidden p-0">
                <ProjectPreview project={project} />

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "var(--brand-cta)" }}>
                      {getCategoryLabel(project.category)}
                    </p>
                    <span
                      className="rounded-full border px-2 py-0.5 text-xs font-medium"
                      style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}
                    >
                      {project.attribution}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-medium md:text-2xl" style={{ color: "var(--brand-heading)" }}>
                    {project.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed md:text-base" style={{ color: "var(--text-secondary)" }}>
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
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

                  <Link
                    href={`/work/${project.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)]"
                    style={{ color: "var(--brand-cta)" }}
                  >
                    View Case Study
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
