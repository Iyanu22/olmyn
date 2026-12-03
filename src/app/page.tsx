import Image from "next/image";
import { Check } from "lucide-react";
import CodeSample from "../components/sections/CodeSample";
import CtaBand from "../components/sections/CtaBand";
import ProjectGrid from "../components/sections/ProjectGrid";
import WorkCollage from "../components/sections/WorkCollage";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import Screenshot from "../components/ui/Screenshot";
import SectionHeading from "../components/ui/SectionHeading";
import TextLink from "../components/ui/TextLink";
import { siteConfig } from "../data/site";
import { servicePages } from "../data/solutions";
import { work } from "../data/work";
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
        <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="text-[2rem] leading-[1.2] sm:text-[2.5rem] xl:text-[2.75rem]">{siteConfig.promise}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              We make software that simplifies daily work, create websites and brands that help businesses get found, and teach practical
              technology skills.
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

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm">
            <figure className="col-span-2">
              <Image
                src="/olpaid/dashboard.webp"
                alt="Olpaid's dashboard, showing fees expected, collected and still owed"
                width={1920}
                height={1195}
                sizes="(min-width: 1024px) 520px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="aspect-[16/9] w-full rounded-lg object-cover object-top"
              />
              <figcaption className="mt-2">
                <span className="font-semibold">Products:</span> Olpaid, for school fees
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/projects/bookshelf.webp"
                alt="A website design for a reading app"
                width={1400}
                height={875}
                sizes="(min-width: 1024px) 260px, 50vw"
                loading="eager"
                className="h-auto w-full rounded-lg"
              />
              <figcaption className="mt-2">
                <span className="font-semibold">Solutions:</span> websites and brands
              </figcaption>
            </figure>
            <figure>
              <CodeSample small />
              <figcaption className="mt-2">
                <span className="font-semibold">Academy:</span> learning by building
              </figcaption>
            </figure>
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
              <Button href="/products/olpaid?request=A+demo#demo" variant="mint" event="olpaid_demo_click">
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
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="Make your business easier to find, trust and engage with.">
              We build the websites, applications and brand materials that help customers choose you.
            </SectionHeading>
            <ul className="mt-8 border-t border-line">
              {servicePages.map(({ slug, name, summary }) => (
                <li key={slug} className="border-b border-line py-4">
                  <h3 className="text-lg">
                    <TextLink href={`/solutions/${slug}`}>{name}</TextLink>
                  </h3>
                  <p className="mt-1.5">{summary}</p>
                </li>
              ))}
            </ul>
            <Button href="/solutions" event="solutions_explore_click" className="mt-8">
              Explore Digital Solutions
            </Button>
          </div>
          <WorkCollage
            images={[work("tiebreak"), work("olmyn-brand"), work("bookshelf")]}
          />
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
          <SectionHeading title="Selected Products & Projects">
            Explore digital products and practical solutions built to solve real-world problems through technology, innovation and thoughtful design.
          </SectionHeading>
          <div className="mt-12">
            <ProjectGrid />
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
