import type { Metadata } from "next";
import Faq from "../components/sections/Faq";
import FinalCTA from "../components/sections/FinalCTA";
import FounderSection from "../components/sections/FounderSection";
import Hero from "../components/sections/Hero";
import Packages from "../components/sections/Packages";
import ProcessTimeline from "../components/sections/ProcessTimeline";
import Segments from "../components/sections/Segments";
import { businessFaqs } from "../data/faq";
import { siteConfig } from "../data/site";

const title = "Olmyn Technologies | Websites for Nigerian Small Businesses";
const description =
  "Get found on Google and messaged on WhatsApp. Websites for Nigerian schools, shops and small businesses, from ₦60,000.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  // Nested metadata objects replace the layout's rather than merging, so these are complete.
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
    images: [{ url: "/logo.png", width: 769, height: 369, alt: siteConfig.name }],
  },
  twitter: { card: "summary", title, description, images: ["/logo.png"] },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Packages />
      <Segments />
      <ProcessTimeline />
      <FounderSection variant="home" background="page" />
      <Faq items={businessFaqs} />
      <FinalCTA />
    </>
  );
}
