import PageHero from "../../components/sections/PageHero";
import CtaBand from "../../components/sections/CtaBand";
import ProjectCard from "../../components/sections/ProjectCard";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import { projects } from "../../data/projects";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Products and projects by Olmyn Technologies and its founder, including Olpaid, WIYANOS, PickupLogistics and CastVote.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Explore what we're building" intro="Our own products, and projects our founder has built alone or in a team. Each one says who did the work." />
      <section className="py-16 md:py-24">
        <Container className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h2" />
          ))}
        </Container>
      </section>
      <CtaBand title="Have a project in mind?">
        <Button href="/solutions?request=A+quote#enquire" variant="light" event="quote_click">
          Get a Quote
        </Button>
      </CtaBand>
    </>
  );
}
