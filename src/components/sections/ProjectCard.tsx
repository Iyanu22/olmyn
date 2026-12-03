import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import type { Project } from "../../data/projects";

type Props = { project: Project; flagship?: boolean; headingLevel: "h2" | "h3" };

/** The name opens the project's page here; "View Project" opens the project itself. */
export default function ProjectCard({ project, flagship, headingLevel: Heading }: Props) {
  const details = [
    { label: "Founder's role", value: project.role },
    ...(project.achievement ? [{ label: "Achievement", value: project.achievement }] : []),
    { label: "Built with", value: project.technologies.join(", ") },
  ];

  return (
    <article className={`group flex flex-col ${flagship ? "md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12" : ""}`}>
      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-mist">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1400}
          height={875}
          sizes={flagship ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 768px) 530px, 100vw"}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className={`mt-6 flex flex-1 flex-col items-start ${flagship ? "lg:mt-0" : ""}`}>
        <Heading className={`text-navy ${flagship ? "text-3xl md:text-4xl" : "text-2xl"}`}>
          <Link href={project.href ?? `/projects/${project.slug}`} className="hover:underline">
            {project.name}
          </Link>
        </Heading>
        <p className="mt-1 font-medium">{project.classification}</p>
        <p className="mt-4 leading-relaxed">{project.summary}</p>
        <dl className="mb-7 mt-5 space-y-1.5 text-[0.9375rem]">
          {details.map(({ label, value }) => (
            <div key={label}>
              <dt className="inline font-semibold">{label}: </dt>
              <dd className="inline">{value}</dd>
            </div>
          ))}
        </dl>
        <Button href={project.url} variant={flagship ? "primary" : "secondary"} event={`${project.slug}_view_click`} className="mt-auto">
          View Project<span className="sr-only">: {project.name} (opens in a new tab)</span>
        </Button>
      </div>
    </article>
  );
}
