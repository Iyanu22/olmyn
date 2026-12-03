import PageHero from "../../components/sections/PageHero";
import CodeSample from "../../components/sections/CodeSample";
import EnquiryForm from "../../components/forms/EnquiryForm";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import TextLink from "../../components/ui/TextLink";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Olmyn Academy",
  description: "Practical technology education from Olmyn Technologies: web development, digital skills and mentorship for young people and beginners.",
  path: "/academy",
});

const focus = [
  { name: "Web development", text: "Learn to build websites and web applications by making real ones." },
  { name: "Digital skills", text: "Use everyday digital tools with confidence, at work or in your own business." },
  { name: "Bootcamps", text: "Short, practical training for groups, schools and communities." },
  { name: "Youth development", text: "Mentorship for young people finding their way into technology." },
];

const approach = [
  { name: "Learn by building", text: "You use each new idea straight away, by making something with it." },
  { name: "Work on practical projects", text: "Small exercises grow into complete websites." },
  { name: "Leave with skills you can show", text: "Your finished projects are there for employers and clients to open." },
  { name: "Prepare for real work", text: "You use the tools and habits developers use in their jobs. We can't promise you a job, but we can help you get ready for one." },
];

const audiences = [
  { title: "For yourself", text: "Start from the basics, change career or find a mentor.", cta: "Ask about learning", href: "?request=Training+for+myself#enquire" },
  { title: "For a school or organisation", text: "Talk to us about training for your students, staff or community.", cta: "Discuss a partnership", href: "?request=Training+for+a+school+or+organisation#enquire" },
];

const path = ["HTML and CSS", "Responsive design", "JavaScript", "React", "Next.js", "Working with data", "Publishing a website", "Your own project"];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        title="Building practical technology skills and opportunities."
        intro="Olmyn Academy is the education division of Olmyn Technologies. We teach technology by using it, so people leave with skills they can show."
        aside={<CodeSample />}
      >
        <Button href="#enquire" event="academy_enquire_click">
          Ask about training
        </Button>
      </PageHero>

      <section className="border-b border-line py-16 md:py-24">
        <Container>
          <SectionHeading title="How we teach" />
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {approach.map(({ name, text }) => (
              <div key={name} className="border-l-4 border-blue pl-5">
                <dt className="text-xl font-semibold text-navy">{name}</dt>
                <dd className="mt-1.5 text-lg leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading title="What we focus on" />
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {focus.map(({ name, text }) => (
              <div key={name} className="border-t border-line py-6">
                <dt className="text-xl font-semibold text-navy">{name}</dt>
                <dd className="mt-2 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <Container>
          <SectionHeading title="From first page to finished project">The order we teach web development in. No coding experience is needed to begin.</SectionHeading>
          <ol className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {path.map((step, index) => (
              <li key={step} className="border-t-4 border-blue pt-3 text-lg font-medium text-navy">
                {index + 1}. {step}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="enquire" className="border-t border-line bg-mist py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading title="Ask about training">We&apos;ll tell you what&apos;s available now. Dates and fees aren&apos;t published yet.</SectionHeading>
            <ul className="mt-8 space-y-7">
              {audiences.map(({ title, text, cta, href }) => (
                <li key={title}>
                  <h3 className="text-lg text-navy">{title}</h3>
                  <p className="mt-1">{text}</p>
                  <TextLink href={href} event="academy_enquire_click" className="mt-2 text-navy">
                    {cta}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
          <EnquiryForm kind="academy" />
        </Container>
      </section>
    </>
  );
}
