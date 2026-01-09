import React from "react";
import { Badge } from "../../ui/AboutUI/badge";
import { Card, CardContent } from "../../ui/AboutUI/card";

const whatWeDoCards = [
  {
    icon: "https://c.animaapp.com/mjjvzp28Wpldbz/img/whatwedo-2.svg",
    title: "Skill-Based Training",
    description:
      "Curriculum designed by industry experts focusing on high-demand technologies. We move beyond theory to build practical, deployable skills.",
  },
  {
    icon: "https://c.animaapp.com/mjjvzp28Wpldbz/img/whatwedo.svg",
    title: "Internship-Style Programs",
    description:
      "Immersive learning environments that simulate real corporate workflows. Students work on live projects, learning agile methodologies and team collaboration.",
  },
  {
    icon: "https://c.animaapp.com/mjjvzp28Wpldbz/img/whatwedo-1.svg",
    title: "Career & Placement Support",
    description:
      "End-to-end guidance from resume building to interview preparation. We connect qualified candidates directly with our network of hiring partners.",
  },
];

 const WhatWeDoSection = () => {
  return (
    <section className="relative z-[3] w-full bg-[#003e90] py-10 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col items-start">
    <div className="flex justify-center">
  <div className="flex items-center gap-4 mb-6">
    {/* ICON */}
    <span
      className="
        w-10 h-10 flex items-center justify-center
        rounded-full bg-white/15 text-white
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
        bg-transparent border-0 text-white
        text-xl md:text-2xl
        font-semibold tracking-wide
        relative p-0
        [font-family:'DM_Sans',Helvetica]
        animate-fade-in 
        [--animation-delay:120ms]

        after:content-['']
        after:absolute after:left-1/2 after:-bottom-2
        after:-translate-x-1/2
        after:w-12 after:h-[2px]
        after:bg-white
      "
    >
      What we do
    </Badge>
  </div>
</div>



        {/* <h2 className="translate-y-[-1rem] animate-fade-in  [--animation-delay:200ms] text-white text-4xl font-bold [font-family:'DM_Sans',Helvetica] mb-2.5 text-center">
          What We Do
        </h2> */}

        <p className="translate-y-[-1rem] animate-fade-in  [--animation-delay:400ms] text-white text-base ml-14 mt-3 font-medium [font-family:'DM_Sans',Helvetica] text-start max-w-4xl mb-12">
          IQPaths delivers skill-based training, real-world experience, and
          career support designed to prepare learners for the demands of the
          technology industry.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
          {whatWeDoCards.map((card, index) => (
            <Card
              key={index}
              className={`translate-y-[-1rem] animate-fade-in  bg-white rounded-[14px] border-[1.05px] border-[#f0f4f9] shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-transform hover:scale-105`}
              style={{ "--animation-delay": `${600 + index * 200}ms` }}
            >
              <CardContent className="flex flex-col items-start gap-6 p-5">
                <img className="w-12 h-12" alt={card.title} src={card.icon} />

                <h3 className="text-[#0e162b] text-xl font-bold [font-family:'DM_Sans',Helvetica] leading-7">
                  {card.title}
                </h3>

                <p className="text-[#45556c] text-base font-normal [font-family:'Inter',Helvetica] leading-[26px]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;