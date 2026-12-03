import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/projects";

export default function ProjectCard({ project, headingLevel: Heading = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      {project.image && (
        <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-mist">
          <Image src={project.image.src} alt={project.image.alt} width={1400} height={875} sizes="(min-width: 768px) 540px, 100vw" className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />
        </div>
      )}
      <Heading className="mt-5 text-xl text-navy">
        <Link href={project.href ?? `/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline">
          {project.name}
        </Link>
      </Heading>
      <p className="mt-1">{project.summary}</p>
      <p className="mt-2 text-sm text-muted">
        {project.kind}. {project.credit}.
      </p>
    </article>
  );
}
