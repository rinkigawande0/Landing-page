import { CheckIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../ui/AboutUI/badge";

const features = [
  "ATS-friendly resume generation",
  "Intelligent job description analysis",
  "Personalized job recommendations",
  "Interview readiness scoring",
];

const JobQSection = () => {
  return (
    <section className="relative z-[4] h-[900px] lg:h-[550px] flex-1 bg-[linear-gradient(180deg,rgba(236,245,255,1)_0%,rgba(255,255,255,1)_100%)]
py-[61px] px-4 sm:px-8 lg:px-[194px]">
      
      <div className="relative flex flex-col lg:flex-row items-start lg:gap-[147px] gap-[10px] ml-0 lg:ml-[10%]">

        {/* Line – desktop only */}
        <img
          className="hidden lg:block absolute left-[-40px] top-[70px] w-2 h-[372px]"
          alt="Line"
          src="https://c.animaapp.com/mjjvzp28Wpldbz/img/line-10.svg"
        />

        {/* Left Content */}
        <div className="flex flex-col gap-[18px] w-full lg:max-w-[450px] translate-y-[-1rem] animate-fade-in  px-5">
         <div className="flex justify-start -ml-16 mb-6">
  <div className="flex items-start ml-10 gap-4">
    {/* ICON */}
    <span
      className="
        w-10 h-10 flex items-center justify-center
        rounded-full bg-[#01377e]/10 text-[#01377e]
        text-lg 
        animate-fade-in 
        [--animation-delay:0ms]
      "
    >
      ✦
    </span>

    {/* LABEL */}
    <Badge
      variant="outline"
      className="
        bg-transparent border-0 text-[#01377e]
        text-xl md:text-2xl
        font-semibold tracking-wide
        relative p-0
        animate-fade-in 
        [--animation-delay:120ms]

        after:content-['']
        after:absolute after:left-1/2 after:-bottom-2
        after:-translate-x-1/2
        after:w-12 after:h-[2px]
        after:bg-[#01377e]
      "
    >
      Our Product
    </Badge>
  </div>
</div>


          <h2 className="font-bold text-[#01377e] text-3xl mt-3 -ml-3 w-[400px]">
            JobQ - Resume builder and ATS analyzer
          </h2>

          <p className="w-full lg:w-[426px] text-[#01377e] text-base text-justify">
            An intelligent career acceleration platform designed to streamline
            the journey from applicant to employee. JobQ optimizes every
            touchpoint in the hiring process.
          </p>

          <div className="flex flex-col w-full lg:w-[426px] gap-4 mt-[18px]">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-[#01377e] mt-0.5 flex-shrink-0" />
                <p className="text-[#314157] text-base leading-6">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex items-center  justify-center ml-2 w-[340px] lg:w-[542px] lg:h-[420px] h-[335px] bg-[#fbfcfc] rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in ">
          <img
            className="mt-px h-[300px] lg:h-[350px] w-[100%] lg:w-[553px] object-cover"
            alt="Final animation"
            src="https://c.animaapp.com/mjjvzp28Wpldbz/img/final-animation-1.png"
          />
        </div>
      </div>
    </section>
  );
};

export default JobQSection;
