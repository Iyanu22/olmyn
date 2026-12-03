import Image from "next/image";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { products } from "../../data/products";

const olpaid = products.find((product) => product.slug === "olpaid")!;

/** Olpaid's product video. Until demoVideoId is set in data/products.ts, it says the video is on its way. */
export default function DemoVideo() {
  return (
    <section id="video" className="border-t border-line py-16 md:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <SectionHeading title="Watch Olpaid at work" className="text-forest">
            {olpaid.demoVideoId ? "A quick look at recording a payment, sharing the receipt and finding who still owes." : "We're making a short video. You don't have to wait for it: we can show you Olpaid live."}
          </SectionHeading>
          <Button href="?request=A+demo#demo" variant="forest" event="olpaid_demo_click" className="mt-8">
            Book a Demo
          </Button>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-forest">
          {olpaid.demoVideoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${olpaid.demoVideoId}`}
              title="Olpaid product demonstration"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <>
              <Image src={olpaid.image.src} alt="" fill sizes="(min-width: 1024px) 660px, 100vw" className="object-cover object-top opacity-25" />
              <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-xl font-semibold text-white sm:text-2xl">Product video coming soon</p>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
