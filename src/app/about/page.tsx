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
  {
    title: "Be found online",
    problem: "Good businesses lose customers who can't find them.",
    text: "We help them get seen, understood and contacted.",
    href: "/solutions",
    link: "Digital Solutions",
  },
  {
    title: "Replace the paperwork",
    problem: "Schools still work out fees by hand.",
    text: "Before building Olpaid, we asked two schools and a tutorial centre what was hardest. They said working out balances and chasing unpaid fees, so we started there.",
    href: "/products",
    link: "Digital Products",
  },
  {
    title: "Learn the skills",
    problem: "Many people want to work in technology and don't know where to begin.",
    text: "We teach them by helping them build real things.",
    href: "/academy",
    link: "Olmyn Academy",
  },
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
          <SectionHeading title="Why Olmyn exists">Useful technology often doesn&apos;t reach the people it could help most. We work on three parts of that problem.</SectionHeading>
          <div className="mt-10">
            {commitments.map(({ title, problem, text, href, link }) => (
              <div key={title} className="grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_1.8fr] md:gap-12">
                <h3 className="text-2xl text-navy">{title}</h3>
                <div className="text-lg leading-relaxed">
                  <p>
                    <span className="font-semibold">{problem}</span> {text}
                  </p>
                  <TextLink href={href} className="mt-3 text-base text-navy">
                    {link}
                  </TextLink>
                </div>
              </div>
            ))}
          </div>
          <p className="border-t border-line pt-8 text-lg">We&apos;re an emerging company, and we&apos;re building our track record one project at a time.</p>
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
