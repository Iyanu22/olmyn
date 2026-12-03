import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppButton from "../ui/WhatsAppButton";
import EnquiryForm from "../forms/EnquiryForm";

/** The one enquiry form for all Digital Solutions pages. Each page passes the service it's about. */
export default function SolutionsEnquiry({ service }: { service?: string }) {
  return (
    <section id="enquire" className="border-t border-line bg-mist py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading title="Tell us what you need">Ask for a quote, a consultation or a free review of how customers find you online.</SectionHeading>
          <div className="mt-8">
            <WhatsAppButton message={`Hello Olmyn, I'd like to ask about ${service ? service.toLowerCase() : "your digital solutions"}.`} />
          </div>
        </div>
        <EnquiryForm kind="solutions" defaults={service ? { request: "A quote", service } : undefined} />
      </Container>
    </section>
  );
}
