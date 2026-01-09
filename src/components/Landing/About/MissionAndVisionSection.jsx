import React from "react";
import { Card, CardContent } from "../../ui/AboutUI/card";
import { Separator } from "../../ui/AboutUI/separator";

const missionItems = [
  "Democratize access to high-quality technical training",
  "Bridge the disconnect between academic curriculum and industry needs",
  "Empower students with actionable career intelligence",
  "Build a sustainable talent pipeline for the technology sector",
];

const MissionAndVisionSection = () => {
  return (
    <section className="flex justify-center bg-[#feffff] py-9">
      <div className="w-full max-w-[1292px] px-4 translate-y-[-1rem] animate-fade-in  [--animation-delay:200ms]">
        <Card className="bg-[#0046a4] rounded-3xl shadow-[0px_25px_50px_-12px_#00000040] border-0">
          <CardContent className="flex flex-col lg:flex-row items-center justify-center gap-10 px-[50px] py-[55px]">
            <div className="flex flex-col items-start gap-6 flex-1">
              <div className="flex items-center gap-3">
                <img
                  className="w-12 h-12"
                  alt="Mission icon"
                  src="https://c.animaapp.com/mjjvzp28Wpldbz/img/container-3.svg"
                />
                <h2 className="font-bold text-white text-2xl -ml-3 lg:mt-3 leading-8 whitespace-nowrap [font-family:'DM_Sans',Helvetica] tracking-[0]">
                  Our Mission
                </h2>
              </div>

             <ul className="flex flex-col items-start gap-4 w-[320px] lg:w-full list-disc list-outside pl-6 marker:text-white/70">
  {missionItems.map((item, index) => (
    <li
      key={index}
      className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-[29.2px]"
    >
      {item}
    </li>
  ))}
</ul>

            </div>

            <Separator
              orientation="vertical"
              className="hidden lg:block h-[296px] w-[1px] bg-white/30"
            />

            <div className="flex flex-col items-start gap-6 flex-1 lg:-mt-14">
              <div className="flex items-center gap-6 ">
                <img
                  className="w-12 h-12 lg:mb-16 mb-12"
                  alt="Vision icon"
                  src="https://c.animaapp.com/mjjvzp28Wpldbz/img/container-4.svg"
                />
                <h2 className="font-bold text-white text-2xl lg:mb-16 -ml-6 leading-8 whitespace-nowrap [font-family:'DM_Sans',Helvetica] tracking-[0] mb-12">
                  Our Vision
                </h2>
              </div>

              <p className="[font-family:'Inter',Helvetica] w-[300px] lg:w-full -mt-14 font-normal text-white text-lg tracking-[0] leading-[29.2px]">
                To create a world where every aspiring technology professional
                has the guidance, skills, and opportunity to build a meaningful
                career, regardless of their background or starting point.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MissionAndVisionSection;
