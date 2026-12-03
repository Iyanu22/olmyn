import { notFound } from "next/navigation";
import Packages from "../../../components/sections/Packages";
import PageHero from "../../../components/sections/PageHero";
import SolutionsEnquiry from "../../../components/sections/SolutionsEnquiry";
import WorkCollage from "../../../components/sections/WorkCollage";
import WorkflowDiagram from "../../../components/sections/WorkflowDiagram";
import Button from "../../../components/ui/Button";
import Container from "../../../components/ui/Container";
import SectionHeading from "../../../components/ui/SectionHeading";
import { servicePages } from "../../../data/solutions";
import { pageMetadata } from "../../../lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

const findPage = async (params: Props["params"]) => {
  const { slug } = await params;
  return servicePages.find((page) => page.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const page = await findPage(params);
  return pageMetadata({ title: `${page.name} in Nigeria`, description: page.description, path: `/solutions/${page.slug}` });
}

const steps = [
  { title: "Tell us what you need", text: "We ask about your business before we suggest anything." },
  { title: "Agree it in writing", text: "You get the price, scope and date before you pay a deposit." },
  { title: "Approve and launch", text: "Nothing goes live until you're happy with it." },
];

export default async function ServicePage({ params }: Props) {
  const page = await findPage(params);

  return (
    <>
      <PageHero title={page.title} intro={page.intro} aside={page.work.length > 0 ? <WorkCollage eager images={page.work} /> : <WorkflowDiagram />}>
        <Button href="?request=A+quote#enquire" event="quote_click">
          Get a Quote
        </Button>
        <Button href="?request=A+consultation#enquire" variant="secondary" event="consultation_click">
          Book a Consultation
        </Button>
      </PageHero>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading title="What we offer" />
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {page.offers.map(({ name, detail }) => (
              <div key={name} className="border-t border-line py-6">
                <dt className="text-xl font-semibold text-navy">{name}</dt>
                <dd className="mt-2 leading-relaxed">{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-20">
        <Container>
          <SectionHeading title="How we work" />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <h3 className="text-lg text-navy">
                  {index + 1}. {title}
                </h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {page.slug === "websites" && <Packages />}
      <SolutionsEnquiry service={page.service} />
    </>
  );
}
