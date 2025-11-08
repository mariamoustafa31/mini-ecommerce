import React from "react";
import {
  AboutIntro,
  QualitySection,
  WhoWeAre,
  OurMission,
} from "@/features/about";
import { Services } from "@/features/home";
const About = () => {
  return (
    <section className="about-section relative min-h-screen  justify-center items-center">
      <AboutIntro />
      <WhoWeAre />
      <OurMission />
      <QualitySection />
      <Services />
    </section>
  );
};

export default About;
