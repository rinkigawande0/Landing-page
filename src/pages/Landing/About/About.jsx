import React from "react";

import HeroSection from "../../../components/Landing/About/HeroSection";
import WhySection from "../../../components/Landing/About/WhySection";
import WhatWeDoSection from '../../../components/Landing/About/WhatWeDoSection';
import JobQSection from "../../../components/Landing/About/JobQSection";
import MissionAndVisionSection from "../../../components/Landing/About/MissionAndVisionSection";
import ExpertiseSection from "../../../components/Landing/About/ExpertiseSection";
import JourneySection from "../../../components/Landing/About/JourneySection";
import TeamGlimpses from "../../../components/Landing/About/TeamGlimpses";

const About = () => {
  return (
    <div>
      <HeroSection />
      <WhySection />
      <WhatWeDoSection />
      <JobQSection />
      <MissionAndVisionSection />
      <TeamGlimpses />
      <ExpertiseSection />
      <JourneySection />
    </div>
  );
};

export default About;
