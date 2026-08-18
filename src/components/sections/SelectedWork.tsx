import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";
import { projects } from "../../data/projects";

const gradientAngles = [135, 160, 110, 145];

function getCategoryLabel(category: string) {
  return category.split(" — ")[0];
}

export default function SelectedWork() {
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
            A few projects I&apos;ve designed and built end-to-end.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.slug} className="card group overflow-hidden p-0">
              <div
                role="img"
                aria-label={`${project.name} — project preview`}
                className="relative h-56 w-full overflow-hidden md:h-64"
                style={{
                  background: `linear-gradient(${gradientAngles[index % gradientAngles.length]}deg, color-mix(in srgb, var(--brand-heading) 12%, var(--bg-page)), color-mix(in srgb, var(--brand-cta) 22%, var(--bg-page)))`,
                }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(0deg, color-mix(in srgb, var(--brand-heading) 25%, transparent), transparent 60%)",
                  }}
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 md:p-8">
                <p
                  className="text-xs font-medium uppercase tracking-wide"
                  style={{ color: "var(--brand-cta)" }}
                >
                  {getCategoryLabel(project.category)}
                </p>
                <h3
                  className="mt-2 text-xl font-medium md:text-2xl"
                  style={{ color: "var(--brand-heading)" }}
                >
                  {project.name}
                </h3>
                <p
                  className="mt-3 line-clamp-2 text-sm leading-relaxed md:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-1 text-xs font-medium"
                      style={{
                        borderColor: "var(--border-default)",
                        color: "var(--text-secondary)",
                      }}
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
  );
}
