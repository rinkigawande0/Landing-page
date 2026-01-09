import React from "react";
import { Card, CardContent } from "../../ui/AboutUI/card";

 const WhySection = () => {
  return (
    <section className="z-[2] flex-1 min-h-[500px] flex justify-center bg-white">

    <Card
  className="relative mt-[61px] w-[350px] lg:w-[896px] lg:h-[403px]
  flex flex-col items-center gap-10 pb-10
  bg-white rounded-3xl 
  border border-[#0068d130]
  shadow-[2px_4px_20px_#00000026]
  overflow-hidden
  translate-y-[-1rem] animate-fade-in 
  [--animation-delay:200ms]
  before:absolute before:top-0 before:left-0
  before:w-full before:h-[6px]
  before:bg-[linear-gradient(90deg,rgba(0,85,216,0.8)_0%,rgba(27,66,112,1)_50%,rgba(0,85,216,0.8)_100%)]
"
>

        <div className="w-full h-2 bg-[linear-gradient(90deg,rgba(0,85,216,0.8)_0%,rgba(27,66,112,1)_50%,rgba(0,85,216,0.8)_100%)]" />

        <CardContent className="flex flex-col items-center gap-10 px-0 pt-0 pb-0 w-full">
          <h2 className="self-stretch [font-family:'DM_Sans',Helvetica] font-bold lg:mt-3 text-[#0e162b] lg:text-4xl text-xl -mb-8 lg:-mb-3 text-center tracking-[0] leading-10 translate-y-[-1rem] animate-fade-in  [--animation-delay:400ms]">
            Why IQ Paths Exists
          </h2>

          <div className="flex flex-col w-full max-w-[798px] items-start gap-5 px-4">
            <p className="self-stretch [font-family:'DM_Sans',Helvetica] font-normal text-[#45556c]  lg:text-xl text-center tracking-[0] leading-[32.5px] translate-y-[-1rem] animate-fade-in  [--animation-delay:600ms]">
              The technology landscape is evolving faster than traditional
              curriculums can keep up. Students often graduate with strong
              theoretical knowledge but lack the practical, hands-on experience
              that modern employers demand.
            </p>

            <p className="self-stretch [font-family:'DM_Sans',Helvetica] font-bold text-transparent lg:text-2xl text-center tracking-[0] leading-8 bg-clip-text bg-gradient-to-r from-[#0055d8] to-[#1b4270] translate-y-[-1rem] animate-fade-in  [--animation-delay:800ms]">
              We exist to solve the employability paradox.
            </p>

            <p className="self-stretch [font-family:'DM_Sans',Helvetica] font-normal text-[#45556c] lg:text-xl text-center tracking-[0] leading-[32.5px] translate-y-[-1rem] animate-fade-in  [--animation-delay:1000ms]">
              By providing internship-style training and real-world project
              exposure, we ensure that talent is not just educated, but truly
              industry-ready from day one.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default WhySection;