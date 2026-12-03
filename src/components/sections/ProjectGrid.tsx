import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

/** The three selected projects, with the flagship across the top. */
export default function ProjectGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-16">
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} flagship={index === 0} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
