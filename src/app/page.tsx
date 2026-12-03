import Image from "next/image";
import { Check } from "lucide-react";
import CtaBand from "../components/sections/CtaBand";
import ProjectCard from "../components/sections/ProjectCard";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import Screenshot from "../components/ui/Screenshot";
import SectionHeading from "../components/ui/SectionHeading";
import TextLink from "../components/ui/TextLink";
import { projects } from "../data/projects";
import { siteConfig } from "../data/site";
import { services } from "../data/solutions";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata({
  title: "Olmyn Technologies | Technology company in Nigeria",
  description: "Digital products, practical business solutions and technology education from Lagos, Nigeria. Makers of Olpaid, school fee management software.",
  path: "/",
});

const divisions = [
  {
    name: "Digital Products",
    description: "Purpose-built software designed to solve everyday operational challenges and help organisations work smarter.",
    cta: "Explore Products",
    href: "/products",
    event: "division_products_click",
    style: "bg-navy text-white",
    link: "text-white",
  },
  {
    name: "Digital Solutions",
    description: "Practical digital services that help businesses strengthen their online presence, improve customer engagement and operate more efficiently.",
    cta: "Explore Digital Solutions",
    href: "/solutions",
    event: "division_solutions_click",
    style: "bg-[#bfdcf8]",
    link: "text-navy",
  },
  {
    name: "Olmyn Academy",
    description: "Practical technology education designed to equip individuals with relevant digital skills and opportunities for the digital economy.",
    cta: "Explore Academy",
    href: "/academy",
    event: "division_academy_click",
    style: "bg-[#eef1f6]",
    link: "text-navy",
  },
];

const olpaidFeatures = [
  "Student and fee management",
  "Payment tracking",
  "Instant PDF receipts",
  "Outstanding balance reports",
  "WhatsApp payment reminders",
  "Spreadsheet migration",
  "Offline payment recording",
  "Staff roles and permissions",
];

const reasons = [
  { title: "Practical solutions", text: "We focus on solving actual business and operational challenges." },
  { title: "Business understanding", text: "We work to understand your goals before recommending solutions." },
  { title: "Digital-first thinking", text: "We leverage relevant technology to help organisations grow." },
  { title: "Continued support", text: "We value long-term relationships beyond project delivery." },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-navy text-white">
        <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h1 className="text-[2rem] leading-[1.2] sm:text-[2.5rem] xl:text-[2.875rem] xl:leading-[1.18]">{siteConfig.promise}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Olmyn Technologies delivers practical digital products, business solutions and technology education. We help businesses improve
              visibility, simplify operations and embrace technology while equipping individuals with relevant digital skills.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/solutions" variant="light" event="hero_solutions_click">
                Explore Our Solutions
              </Button>
              <Button href="/products/olpaid" variant="outline" event="hero_olpaid_click">
                Discover Olpaid
              </Button>
            </div>
          </div>

          <div className="relative pb-6 lg:h-[27rem] lg:pb-0">
            <Image
              src="/olpaid/dashboard.webp"
              alt="Olpaid, Olmyn's school fee software, showing fees expected, collected and still owed"
              width={1920}
              height={1195}
              sizes="(min-width: 1024px) 700px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full rounded-lg lg:absolute lg:left-10 lg:top-0 lg:w-[43rem] lg:max-w-none"
            />
            <Image
              src="/olpaid/m-payment.webp"
              alt="Recording a payment in Olpaid on a phone"
              width={780}
              height={1406}
              sizes="180px"
              loading="eager"
              className="absolute -bottom-2 left-4 hidden h-auto w-36 rounded-xl border-4 border-navy sm:block lg:-left-2 lg:bottom-0 lg:w-44"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading title="Technology solutions for business, education and growth." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {divisions.map(({ name, description, cta, href, event, style, link }) => (
              <article key={name} className={`cut-corner flex flex-col p-7 md:p-9 ${style}`}>
                <h3 className="pr-8 text-2xl">{name}</h3>
                <p className="mb-8 mt-4 flex-1 leading-relaxed">{description}</p>
                <div>
                  <TextLink href={href} event={event} className={link}>
                    {cta}
                  </TextLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-forest py-16 text-white md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/olpaid/icon.svg" alt="" width={48} height={48} unoptimized />
              <p className="leading-tight">
                <span className="block text-2xl font-semibold">Olpaid</span>
                By Olmyn Technologies.
              </p>
            </div>
            <h2 className="mt-7 text-[1.75rem] leading-tight md:text-4xl md:leading-tight">School fee management, without the paperwork.</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Manage school fees, record payments, issue receipts and track outstanding balances from one simple platform designed for schools and
              tutorial centres.
            </p>
            <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {olpaidFeatures.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-mint" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/products/olpaid?request=A+demo#demo" variant="light" event="olpaid_demo_click">
                Book a Demo
              </Button>
              <Button href="/products/olpaid" variant="outline" event="olpaid_explore_click">
                Explore Olpaid
              </Button>
            </div>
          </div>
          <Screenshot
            src="/olpaid/record-payment.webp"
            alt="Recording a student's payment in Olpaid, with the receipt shown beside the form"
            width={1545}
            height={1092}
            caption="Recording a payment. The receipt fills in as you type. Sample data."
          />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title="Make your business easier to find, trust and engage with.">
              We help businesses build a stronger digital presence through practical technology and creative solutions.
            </SectionHeading>
            <Button href="/solutions" event="solutions_explore_click" className="mt-8">
              Explore Digital Solutions
            </Button>
          </div>
          <ul className="border-t border-line">
            {services.map(({ name, outcome, href }) => (
              <li key={name} className="border-b border-line py-6">
                <h3 className="text-xl">
                  <TextLink href={href}>{name}</TextLink>
                </h3>
                <p className="mt-2 leading-relaxed">{outcome}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-20">
        <Container>
          <SectionHeading title="Technology built around real needs." />
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-lg font-semibold text-navy">{title}</dt>
                <dd className="mt-2 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading title="Explore what we're building." />
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sky py-16 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading title="Building practical skills for a digital future.">
            Olmyn Academy is our education division. We want more people, especially young people, to learn technology by using it, and to find real
            opportunities with those skills.
          </SectionHeading>
          <div className="lg:text-right">
            <Button href="/academy" variant="secondary" event="academy_explore_click">
              Explore Olmyn Academy
            </Button>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Let's build something that moves your business forward."
        text="Whether you need a digital product, a stronger online presence or a practical technology solution, Olmyn is ready to help."
      >
        <Button href="/contact" variant="light" event="final_contact_click">
          Start a Conversation
        </Button>
      </CtaBand>
    </>
  );
}
