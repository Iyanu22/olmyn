import Image from "next/image";
import { Check } from "lucide-react";
import DemoVideo from "../../../components/sections/DemoVideo";
import CtaBand from "../../../components/sections/CtaBand";
import Faq from "../../../components/sections/Faq";
import EnquiryForm from "../../../components/forms/EnquiryForm";
import Button from "../../../components/ui/Button";
import Container from "../../../components/ui/Container";
import Screenshot from "../../../components/ui/Screenshot";
import SectionHeading from "../../../components/ui/SectionHeading";
import WhatsAppButton from "../../../components/ui/WhatsAppButton";
import { siteConfig } from "../../../data/site";
import { pageMetadata } from "../../../lib/metadata";

const description =
  "School fee management software for Nigerian schools and tutorial centres. Record payments, issue receipts and track outstanding fees.";

export const metadata = pageMetadata({
  title: "Olpaid: School Fee Management Software in Nigeria",
  description,
  path: "/products/olpaid",
  image: "/og-olpaid.png",
});

const product = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Olpaid",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description,
  url: `${siteConfig.url}/products/olpaid`,
  publisher: { "@type": "Organization", name: siteConfig.name },
};

const problems = [
  "Payments are hard to trace",
  "Records are missing or don't agree",
  "Working out balances takes hours",
  "Parents dispute past payments",
  "Following up on unpaid fees is awkward",
  "Receipts are written by hand",
];

/**
 * Every claim here was checked against the Olpaid code and demo (December 2026).
 * Not live, so not mentioned: SMS reminders, online payments, published pricing.
 */
const featureGroups = [
  {
    title: "Start from the records you already have",
    image: { src: "/olpaid/import.webp", width: 1545, height: 900, alt: "Olpaid's import screen for uploading an existing Excel or CSV sheet" },
    features: [
      { name: "Spreadsheet import", text: "Upload your Excel or CSV sheet, with balances. Check everything before it's saved." },
      { name: "Student management", text: "Keep each student's class, parent contact, bills and payments together." },
      { name: "Fee configuration", text: "Set fees by term or month. Tutorial centres can price each lesson session." },
    ],
  },
  {
    title: "Record a payment and issue the receipt",
    image: { src: "/olpaid/record-payment.webp", width: 1545, height: 1092, alt: "Recording a bank transfer in Olpaid, with a receipt preview beside it" },
    features: [
      { name: "Payment recording", text: "Record cash, bank transfers and POS payments. Balances update straight away." },
      { name: "PDF receipts", text: "Every payment gets a numbered receipt you can share from your phone." },
      { name: "Works offline", text: "Record payments without a connection. They're sent when you're back online." },
    ],
  },
  {
    title: "Know who owes, and follow up politely",
    image: { src: "/olpaid/quick-reply.webp", width: 1545, height: 1092, alt: "A ready-to-send WhatsApp message about a student's balance in Olpaid" },
    features: [
      { name: "Balance tracking", text: "See what's owed by student and class. Unpaid balances and credits carry forward." },
      { name: "WhatsApp reminders", text: "Olpaid writes the message with the right name and amount. You send it from your own WhatsApp." },
    ],
  },
  {
    title: "Keep every change accountable",
    image: { src: "/olpaid/activity.webp", width: 1545, height: 1056, alt: "Olpaid's activity history, showing who recorded each payment and when" },
    features: [
      { name: "Staff permissions", text: "Give each person the access they need: owner, admin, staff or view only." },
      { name: "Activity tracking", text: "See who did what and when. Wrong payments are cancelled with a reason, never deleted." },
    ],
  },
];

const steps = [
  "Create your school account.",
  "Set up fees and add student records.",
  "Record payments.",
  "Generate receipts and monitor balances.",
  "Follow up on outstanding payments.",
];

const demoTopics = ["Bring in the student list you already have", "Record a payment and share the receipt", "See who owes, and send a polite reminder"];

const trust = [
  { title: "Your money stays yours", text: "Parents pay your school directly. Olpaid never collects or holds school fees." },
  { title: "Your records are yours", text: "Owners can export the school's data to Excel or PDF." },
  { title: "Access you control", text: "Each school's records are kept separate. Owners confirm sensitive actions with two-step verification." },
  { title: "Clear about privacy", text: "Olpaid doesn't ask for bank cards, BVN or students' photos." },
];

const faqs = [
  { question: "Who is Olpaid designed for?", answer: "Private school owners, administrators and bursars, and people who run tutorial or lesson centres in Nigeria." },
  { question: "Can tutorial centres use it?", answer: "Yes. Tutorial centres get their own setup, with monthly fees and a price for each lesson session." },
  { question: "Can I import existing student records?", answer: "Yes. Upload an Excel or CSV file with names, classes, fees and payments. You check the result before anything is saved." },
  { question: "Can I record payments offline?", answer: "Yes. Payments are kept on your phone and sent when you reconnect. The receipt number is given at that point." },
  { question: "Does Olpaid collect parents' payments?", answer: "No. Parents pay your school the way they do now. You record the payment in Olpaid." },
  { question: "Can multiple staff members use the platform?", answer: "Yes. Each person has their own sign-in, and their role decides what they can see and change." },
  { question: "Can I track outstanding fees?", answer: "Yes. The dashboard shows what's expected, collected and still owed, by class and by student." },
  { question: "How do I get started?", answer: "Request a demo. We'll show you Olpaid and talk through how your school handles fees." },
];

export default function OlpaidPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />

      <section className="bg-forest text-white">
        <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="flex items-center gap-3 font-medium">
              <Image src="/olpaid/icon.svg" alt="" width={40} height={40} unoptimized />
              Olpaid by Olmyn Technologies.
            </p>
            <h1 className="mt-6 text-wrap text-[2rem] leading-tight sm:text-4xl md:text-5xl md:leading-[1.12]">School fee management, without the paperwork.</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              Spend less time searching through payment records and chasing outstanding fees. Manage student balances, record payments and issue
              receipts from one simple platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="?request=A+demo#demo" variant="mint" event="olpaid_demo_click" className="text-lg sm:px-9">
                Book a Demo
              </Button>
              <Button href="#features" variant="outline" event="olpaid_features_click">
                Explore Features
              </Button>
            </div>
          </div>
          <Image
            src="/olpaid/dashboard.webp"
            alt="Olpaid's fee overview: fees expected, collected and still owed, by class"
            width={1920}
            height={1195}
            sizes="(min-width: 1024px) 600px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded-lg"
          />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading title="Still managing school fees manually?" className="text-forest" />
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {problems.map((problem) => (
              <li key={problem} className="border-t border-line py-4 text-lg">
                {problem}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <DemoVideo />

      <section id="features" className="border-t border-line bg-mist py-16 md:py-24">
        <Container>
          <SectionHeading title="Everything you need to manage school fees more efficiently." className="text-forest" />
          <div className="mt-14 space-y-20">
            {featureGroups.map(({ title, image, features }, index) => (
              <div key={title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={index % 2 ? "lg:order-2" : ""}>
                  <h3 className="text-2xl text-forest">{title}</h3>
                  <dl className="mt-5 space-y-5">
                    {features.map(({ name, text }) => (
                      <div key={name}>
                        <dt className="font-semibold">{name}</dt>
                        <dd className="mt-0.5 leading-relaxed">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <Screenshot {...image} />
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xl">
              <span className="font-semibold text-forest">See these screens live, and ask about your own school.</span>
              <span className="mt-1 block text-base">Everything shown here is sample data.</span>
            </p>
            <Button href="?request=A+demo#demo" variant="forest" event="olpaid_demo_click" className="shrink-0">
              Book a Demo
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading title="How it works" className="text-forest" />
          <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step} className="border-t-4 border-mint pt-4">
                <span className="text-2xl font-semibold text-forest">{index + 1}</span>
                <p className="mt-1 text-lg">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-20">
        <Container>
          <SectionHeading title="Your school stays in control" className="text-forest" />
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-lg font-semibold text-forest">{title}</dt>
                <dd className="mt-2 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="demo" className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading title="See how Olpaid works for your school." className="text-forest">
              Tell us a little about your school. We&apos;ll contact you to agree a time, then show you how to:
            </SectionHeading>
            <ul className="mt-5 space-y-2.5 text-lg">
              {demoTopics.map((topic) => (
                <li key={topic} className="flex gap-3">
                  <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-[#0b6b50]" />
                  {topic}
                </li>
              ))}
            </ul>
            <p className="mt-6">You can also ask to join the pilot we&apos;re preparing with our first schools and tutorial centres.</p>
            <h3 className="mt-8 text-lg text-forest">Pricing</h3>
            <p className="mt-1">Contact us for pricing.</p>
            <div className="mt-8">
              <WhatsAppButton message="Hello Olmyn, I'd like to see a demo of Olpaid for my school." />
            </div>
          </div>
          <EnquiryForm kind="olpaid" defaults={{ request: "A demo" }} />
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <SectionHeading title="Questions schools ask" className="text-forest" />
          <Faq items={faqs} />
        </Container>
      </section>

      <CtaBand title="Give your school a simpler way to manage fees." tone="forest">
        <Button href="?request=A+demo#demo" variant="mint" event="olpaid_demo_click">
          Book a Demo
        </Button>
        <Button href="?request=To+join+the+pilot#demo" variant="outline" event="olpaid_pilot_click">
          Request a Pilot
        </Button>
      </CtaBand>
    </>
  );
}
