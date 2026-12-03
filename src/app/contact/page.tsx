import PageHero from "../../components/sections/PageHero";
import EnquiryForm from "../../components/forms/EnquiryForm";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import WhatsAppButton from "../../components/ui/WhatsAppButton";
import { siteConfig } from "../../data/site";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Book an Olpaid demo, get a quote for a digital project, ask about training or send Olmyn Technologies a message.",
  path: "/contact",
});

const routes = [
  { who: "I run a school or tutorial centre", text: "See how Olpaid manages school fees.", cta: "Book an Olpaid demo", href: "/products/olpaid?request=A+demo#demo", event: "olpaid_demo_click" },
  { who: "I run a business or organisation", text: "Websites, applications, branding and automation.", cta: "Get a quote", href: "/solutions?request=A+quote#enquire", event: "quote_click" },
  { who: "I want to learn", text: "Web development and digital skills.", cta: "Ask about training", href: "/academy#enquire", event: "academy_enquire_click" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="How can we help?" intro="Choose what fits you best, so your message goes to the right place." />

      <section className="py-14 md:py-20">
        <Container>
          <ul className="grid gap-x-10 md:grid-cols-3">
            {routes.map(({ who, text, cta, href, event }) => (
              <li key={who} className="flex flex-col items-start border-t-4 border-blue py-6">
                <h2 className="text-xl text-navy">{who}</h2>
                <p className="mb-6 mt-2 flex-1">{text}</p>
                <Button href={href} event={event} variant="secondary">
                  {cta}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-mist py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading title="Something else?">Send us a message, or email us directly.</SectionHeading>
            <p className="mt-6">
              <a href={`mailto:${siteConfig.contactEmail}`} data-event="email_click" className="break-words font-medium text-navy underline">
                {siteConfig.contactEmail}
              </a>
              <br />
              {siteConfig.location}
            </p>
            <div className="mt-6">
              <WhatsAppButton message="Hello Olmyn, I have a question." />
            </div>
          </div>
          <EnquiryForm kind="general" />
        </Container>
      </section>
    </>
  );
}
