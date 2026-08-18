import Faq from "../components/sections/Faq";
import FinalCTA from "../components/sections/FinalCTA";
import FounderMessage from "../components/sections/FounderMessage";
import Hero from "../components/sections/Hero";
import LearningRoadmap from "../components/sections/LearningRoadmap";
import SelectedWork from "../components/sections/SelectedWork";
import SoftwareSolutions from "../components/sections/SoftwareSolutions";
import StudentProjects from "../components/sections/StudentProjects";
import TrustedTechnologies from "../components/sections/TrustedTechnologies";
import WhyChooseOlmyn from "../components/sections/WhyChooseOlmyn";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedTechnologies />
      <WhyChooseOlmyn />
      <LearningRoadmap />
      <StudentProjects />
      <SoftwareSolutions />
      <SelectedWork />
      <FounderMessage />
      <Faq />
      <FinalCTA />
    </>
  );
}
