import React, { useRef } from "react";
import HeroSection from "../../../components/Landing/Home/HeroSection";
import WhyChooseUsSection from "../../../components/Landing/Home/WhyChooseUseSection";
import ServicesSection from "../../../components/Landing/Home/ServicesSection";
import FeaturesSection from "../../../components/Landing/Home/FeaturesSection";
import TestimonialsSection from "../../../components/Landing/Home/TestimonialsSection";
import CTASection from "../../../components/Landing/Home/CTASection";
import IndustriesSection from "../../../components/Landing/Home/IndustriesSection ";
import TechnologiesSection from "../../../components/Landing/Home/TechnologiesSection ";
import ProcessSection from '../../../components/Landing/Home/ProcessSection';

const Landing = () => {
  // Scroll target reference for second section
  const whyChooseRef = useRef(null);

  return (
    <div className="w-full flex flex-col overflow-x-hidden" data-model-id="2:119">
      {/* HeroSection ko scroll function pass karein */}
      <HeroSection scrollToSection={() => {
        whyChooseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }} />

      {/* Target section */}
      <div ref={whyChooseRef}>
        <WhyChooseUsSection />
      </div>

      <ServicesSection />
      <IndustriesSection />
<ProcessSection />
<TechnologiesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Landing;
