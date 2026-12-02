import type { Metadata } from "next";
import Faq from "../components/sections/Faq";
import FinalCTA from "../components/sections/FinalCTA";
import FounderSection from "../components/sections/FounderSection";
import Hero from "../components/sections/Hero";
import Packages from "../components/sections/Packages";
import PainPoints from "../components/sections/PainPoints";
import ProcessTimeline from "../components/sections/ProcessTimeline";
import Segments from "../components/sections/Segments";
import SelectedWork from "../components/sections/SelectedWork";
import TrainingBand from "../components/sections/TrainingBand";
import { businessFaqs } from "../data/faq";
import { siteConfig } from "../data/site";

const title = "Olmyn Technologies | Websites & Digital Presence for Nigerian Small Businesses";
const description =
  "Olmyn Technologies helps Nigerian small businesses become easier to discover, understand and contact online, with websites, landing pages, WhatsApp integration and ongoing visibility care.";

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
      <PainPoints />
      <Packages />
      <Segments />
      <ProcessTimeline />
      <SelectedWork />
      <FounderSection variant="home" />
      <Faq
        items={businessFaqs}
        description="What small-business owners usually ask before getting started."
      />
      <TrainingBand />
      <FinalCTA />
    </>
  );
}
