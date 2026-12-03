import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "../../../components/sections/PageHero";
import Button from "../../../components/ui/Button";
import Container from "../../../components/ui/Container";
import TextLink from "../../../components/ui/TextLink";
import { projects } from "../../../data/projects";
import { pageMetadata } from "../../../lib/metadata";

type Props = { params: Promise<{ slug: string }> };

const caseStudies = projects.filter((project) => !project.href);

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

const findProject = async (params: Props["params"]) => {
  const { slug } = await params;
  return caseStudies.find((project) => project.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const project = await findProject(params);
  return pageMetadata({ title: `${project.name}: ${project.kind}`, description: project.summary, path: `/projects/${project.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);

  return (
    <>
      <PageHero title={project.name} intro={project.summary}>
        {project.liveUrl && (
          <Button href={project.liveUrl} event="project_live_click">
            Visit {project.name}
          </Button>
        )}
      </PageHero>

      <article className="py-14 md:py-20">
        <Container>
          {project.image && (
            <Image src={project.image.src} alt={project.image.alt} width={1400} height={875} sizes="(min-width: 1152px) 1088px, 100vw" loading="eager" className="h-auto w-full rounded-lg border border-line" />
          )}
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
            <section>
              <h2 className="text-2xl text-navy">The problem</h2>
              <p className="mt-3 text-lg leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="text-2xl text-navy">The solution</h2>
              <p className="mt-3 text-lg leading-relaxed">{project.solution}</p>
              <ul className="mt-5 list-disc space-y-1.5 pl-5">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
          </div>
          {project.role && <p className="mt-12 max-w-3xl border-l-4 border-blue pl-5 leading-relaxed">{project.role}</p>}
          <TextLink href="/projects" className="mt-12 text-navy">
            All projects
          </TextLink>
        </Container>
      </article>
    </>
  );
}
