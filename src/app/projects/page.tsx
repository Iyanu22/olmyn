import PageHero from "../../components/sections/PageHero";
import CtaBand from "../../components/sections/CtaBand";
import ProjectGrid from "../../components/sections/ProjectGrid";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Selected Products & Projects",
  description: "Olpaid, an Olmyn product, with Wiyanos, a collaborative hackathon project, and CastVote, an independent product experiment.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Selected Products & Projects"
        intro="Explore digital products and practical solutions built to solve real-world problems through technology, innovation and thoughtful design."
      />
      <section className="py-16 md:py-24">
        <Container>
          <ProjectGrid headingLevel="h2" />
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
