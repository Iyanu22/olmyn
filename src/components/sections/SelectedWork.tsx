import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";
import ProjectPreview from "../illustrations/ProjectPreview";
import { projects } from "../../data/projects";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

function getCategoryLabel(category: string) {
  return category.split(" — ")[0];
}

export default function SelectedWork() {
  const featured = projects.slice(0, 3);

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="selected-work-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Selected Work
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            Selected projects demonstrating experience across frontend engineering, digital products and
            emerging technology solutions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {featured.map((project) => (
            <article key={project.slug} className="card overflow-hidden p-0">
              <ProjectPreview project={project} />

              <div className="p-6">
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
                <h3 className="mt-2 text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                  {project.name}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.summary}
                </p>

                <Link
                  href={`/work/${project.slug}`}
                  className={`mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)] ${focusRing}`}
                  style={{ color: "var(--brand-cta)" }}
                >
                  View Case Study
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)] ${focusRing}`}
            style={{ color: "var(--brand-cta)" }}
          >
            View All Projects
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
