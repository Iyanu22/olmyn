import Image from "next/image";
import PageHero from "../../components/sections/PageHero";
import CtaBand from "../../components/sections/CtaBand";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import TextLink from "../../components/ui/TextLink";
import { founder } from "../../data/site";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "About Olmyn Technologies",
  description: "Olmyn Technologies is an emerging technology company in Lagos, helping businesses become visible and people gain practical digital skills.",
  path: "/about",
});

const commitments = [
  { title: "Visibility for small businesses", text: "Good businesses lose customers who can't find them. We help SMEs get seen, understood and contacted online.", href: "/solutions", link: "Digital Solutions" },
  { title: "Products of our own", text: "We build and own software for specific problems. Olpaid, our first, helps schools manage fees.", href: "/products", link: "Digital Products" },
  { title: "Skills for more people", text: "We want more people, especially young people, to learn technology by using it.", href: "/academy", link: "Olmyn Academy" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Technology with purpose. Solutions with impact."
        intro="Olmyn Technologies is an emerging technology company in Lagos, Nigeria. We exist to make useful technology easier to reach, for the businesses that need it and the people who want to learn it."
      />

      <section className="py-16 md:py-24">
        <Container>
          {commitments.map(({ title, text, href, link }) => (
            <div key={title} className="grid gap-3 border-b border-line py-8 first:pt-0 last:border-0 last:pb-0 md:grid-cols-[1fr_1.6fr] md:gap-12">
              <h2 className="text-2xl text-navy">{title}</h2>
              <div>
                <p className="text-lg leading-relaxed">{text}</p>
                <TextLink href={href} className="mt-3 text-navy">
                  {link}
                </TextLink>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <SectionHeading title="Where we're going" />
          <p className="text-xl leading-relaxed">
            To become a recognised technology company that builds useful products, solves real-world problems and empowers people through technology.
          </p>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-[280px_1fr] md:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-lg">
            <Image src={founder.image} alt={`Portrait of ${founder.name}`} fill sizes="280px" className="object-cover object-[50%_85%]" />
          </div>
          <div>
            <h2 className="text-3xl text-navy">{founder.name}</h2>
            <p className="mt-1 text-muted">{founder.title}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{founder.bio}</p>
            <TextLink href={founder.linkedIn} className="mt-5 text-navy">
              LinkedIn
            </TextLink>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's build something that moves your business forward.">
        <Button href="/contact" variant="light" event="final_contact_click">
          Start a Conversation
        </Button>
      </CtaBand>
    </>
  );
}
