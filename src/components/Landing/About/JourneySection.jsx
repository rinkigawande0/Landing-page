import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../ui/AboutUI/button";

const JourneySection = () => {
  const handleGetStarted = () => {
    window.open(
      "https://www.iqpaths.com/./",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="flex-1 flex flex-col items-center gap-5 bg-[linear-gradient(180deg,rgba(0,62,144,1)_0%,rgba(0,71,164,1)_100%)] py-[62px] px-4">
      <h2 className="translate-y-[-1rem] animate-fade-in  [--animation-delay:0ms] text-center [font-family:'DM_Sans',Helvetica] font-bold text-white lg:w-auto w-[140%]  text-2xl lg:text-4xl tracking-[0] leading-[normal] max-w-[577px]">
        Ready to Start Your Journey?
      </h2>

      <p className="translate-y-[-2rem] animate-fade-in  [--animation-delay:200ms] [font-family:'Inter',Helvetica] font-normal text-white text-base text-justify tracking-[0] leading-[normal] max-w-[564px]">
        Whether you're a student looking to launch your career, an
        institution aiming to improve placement rates, or a company seeking top
        talent.
      </p>

      <Button
        onClick={handleGetStarted}
        className="translate-y-[-2rem] animate-fade-in  [--animation-delay:400ms] h-auto inline-flex items-center justify-center gap-[15px] px-[60px] py-2.5 bg-white rounded-lg border-2 border-solid border-[#1b388e] hover:bg-gray-50 transition-colors"
      >
        <span className="[font-family:'Inter',Helvetica] text-md lg:font-medium text-[#1b388e] lg:text-2xl tracking-[0] leading-[normal]">
          Get Started with IQ Paths
        </span>
        <ArrowRightIcon className="w-[17.41px] h-[17.41px] text-[#1b388e]" />
      </Button>
    </section>
  );
};

export default JourneySection;
