import React from "react";
import { Badge } from "../../ui/AboutUI/badge";
import { Card, CardContent } from "../../ui/AboutUI/card";

const expertiseCategories = [
  { id: 1, title: "College Students & Graduates" },
  { id: 2, title: "Educational Institutions" },
  { id: 3, title: "Early-Stage Professionals" },
  { id: 4, title: "Hiring Partners & Recruiters" },
];

const ExpertiseSection = () => {
  return (
    <section className="z-[6] flex-1 flex flex-col bg-white py-10 px-4 md:px-16 lg:px-24">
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
        Our Expertise
      </Badge>
       </div>
     </div>

      <h2 className="mt-2  font-bold text-[#01377e] text-2xl md:text-3xl lg:text-4xl tracking-[0] leading-snug translate-y-[-1rem] animate-fade-in  [--animation-delay:200ms]">
        Industry-Focused Learning and Career Solutions
      </h2>

      <p className="mt-2 ml-20 md:mt-3 font-normal text-[#01377e] text-base md:text-lg text-justify tracking-[0] leading-relaxed translate-y-[-2rem] animate-fade-in  [--animation-delay:400ms]">
        We help students and early professionals build practical skills, gain
        real-world exposure, and prepare for technology-driven careers.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {expertiseCategories.map((category, index) => (
          <Card
            key={category.id}
            className="flex items-center lg:w-auto justify-center h-[150px] w-[350px] bg-[#01439b] rounded-2xl border-2 border-solid border-[#f0f4f9] shadow-[4px_4px_7.7px_#00000040] transition-transform hover:scale-105 translate-y-[-1rem] animate-fade-in "
            style={{ "--animation-delay": `${600 + index * 100}ms` }}
          >
            <CardContent className="flex items-center justify-center px-4 py-6 md:px-5 md:py-8">
              <h3 className="font-bold text-white text-lg md:text-xl lg:text-2xl text-center leading-7 tracking-[0]">
                {category.title}
              </h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ExpertiseSection;
