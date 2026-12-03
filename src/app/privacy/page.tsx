import PageHero from "../../components/sections/PageHero";
import Container from "../../components/ui/Container";
import { siteConfig } from "../../data/site";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How Olmyn Technologies handles the details you send through this website.", path: "/privacy" });

const sections = [
  { title: "What we collect", text: "What you type into our forms or send us by email or WhatsApp: your name, contact details and what you need. Our website host also keeps technical logs, such as IP addresses." },
  { title: "Why we use it", text: "To reply to you, prepare a demo or quote, and follow up on your request. We don't sell your details or add you to a mailing list." },
  { title: "Who handles it", text: "Our website host and email providers process your message so it can reach us. Some of them may do this outside Nigeria." },
  { title: "Cookies", text: "This website doesn't use advertising or tracking cookies." },
  { title: "How long we keep it", text: "For as long as we need it to deal with your request and any work that follows, or to meet a legal duty." },
  { title: "Your rights", text: `You can ask to see, correct or delete your details by emailing ${siteConfig.contactEmail}. You can also complain to the Nigeria Data Protection Commission.` },
  { title: "Olpaid", text: "This policy covers this website. The Olpaid application has its own privacy notice." },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" intro={`How ${siteConfig.legalName} handles the details you send through this website.`} />
      <Container className="py-14 md:py-20">
        <div className="max-w-3xl space-y-9">
          {sections.map(({ title, text }) => (
            <section key={title}>
              <h2 className="text-xl text-navy">{title}</h2>
              <p className="mt-2 break-words text-lg leading-relaxed">{text}</p>
            </section>
          ))}
          <p className="text-muted">Last updated: December 2026</p>
        </div>
      </Container>
    </>
  );
}
