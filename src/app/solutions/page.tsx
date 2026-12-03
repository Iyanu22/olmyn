import Packages from "../../components/sections/Packages";
import PageHero from "../../components/sections/PageHero";
import WorkCollage from "../../components/sections/WorkCollage";
import SolutionsEnquiry from "../../components/sections/SolutionsEnquiry";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import TextLink from "../../components/ui/TextLink";
import { services } from "../../data/solutions";
import { work } from "../../data/work";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Solutions for Nigerian Businesses",
  description: "Websites, business applications, branding and automation for small businesses, schools and growing organisations in Nigeria.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="Helping businesses build visibility and operate better."
        intro="From professional websites to practical business applications, branding and automation, we help businesses embrace technology and create stronger digital experiences."
        aside={<WorkCollage eager images={[work("wiyanos"), work("tiebreak"), work("olmyn-brand")]} />}
      >
        <Button href="?request=A+quote#enquire" event="quote_click">
          Get a Quote
        </Button>
        <Button href="#services" variant="secondary" event="services_click">
          Explore Our Services
        </Button>
      </PageHero>

      <section id="services" className="border-b border-line py-16 md:py-24">
        <Container>
          <SectionHeading title="What we can do for you" />
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {services.map(({ name, outcome, href }) => (
              <li key={name} className="border-t border-line py-7">
                <h3 className="text-xl">
                  <TextLink href={href}>{name}</TextLink>
                </h3>
                <p className="mt-2 leading-relaxed">{outcome}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Packages />
      <SolutionsEnquiry />
    </>
  );
}
