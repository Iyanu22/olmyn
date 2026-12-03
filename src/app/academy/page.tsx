import PageHero from "../../components/sections/PageHero";
import EnquiryForm from "../../components/forms/EnquiryForm";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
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

const path = ["HTML and CSS", "Responsive design", "JavaScript", "React", "Next.js", "Working with data", "Publishing a website", "Your own project"];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        title="Building practical technology skills and opportunities."
        intro="Olmyn Academy is the education division of Olmyn Technologies. We teach technology by using it, so people leave with skills they can show."
      >
        <Button href="#enquire" event="academy_enquire_click">
          Ask about training
        </Button>
      </PageHero>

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
          <SectionHeading title="Ask about training">We haven&apos;t published dates or fees. Tell us what you want to learn, and we&apos;ll let you know what&apos;s available.</SectionHeading>
          <EnquiryForm kind="academy" />
        </Container>
      </section>
    </>
  );
}
