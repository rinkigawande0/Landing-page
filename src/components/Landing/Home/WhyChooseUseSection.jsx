// import React, { useEffect, useRef } from "react";
// import { Card, CardContent } from '../../ui/LandingHomeUI/card';
// import { Separator } from "../../ui/LandingHomeUI/separator";

// const featureCards = [
//   {
//     title: "Career-Centric Approach",
//     description:
//       "We begin with careers—not content. Every program, tool, and platform is designed to move someone forward in life, not just teach skills.",
//     position: "top-[50px] left-0",
//     animationDelay: "200ms",
//   },
//   {
//     title: "Technology-First Solutions",
//     description:
//       "We use modern software and data-driven design to build platforms and tools that actually create outcomes.",
//     position: "top-[105px] left-[529px]",
//     animationDelay: "400ms",
//   },
//   {
//     title: "Practical & Scalable",
//     description:
//       "Real work. Real projects. Real clarity. Because knowledge only matters when it turns into action.",
//     position: "top-[230px] left-0",
//     animationDelay: "600ms",
//   },
//   {
//     title: "End-to-End Expertise",
//     description:
//       "From internships and tools to software and exposure—we don’t offer pieces. We offer the full journey..",
//     position: "top-[280px] left-[529px]",
//     animationDelay: "800ms",
//   },
// ];

// const WhyChooseUsSection = () => {
//    const cardRefs = useRef([]);

// useEffect(() => {
//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate-card-pop");
//           observer.unobserve(entry.target); // run only once
//         }
//       });
//     },
//     { threshold: 0.2 }
//   );

//   cardRefs.current.forEach((el) => el && observer.observe(el));

//   return () => observer.disconnect();
// }, []);

//   return (

// // {/* <section
// //   className="
// //     z-[2] flex flex-col
// //     bg-[linear-gradient(180deg,rgba(0,110,255,1)_0%,rgba(0,62,145,1)_100%)]
// //     md:h-[500px]
// //   "
// // >
//  <section
//   className="
//     z-[2] flex flex-col
//     bg-[linear-gradient(180deg,#ffffff_0%,#f2f4f8_100%)]
//     md:h-[500px]
//   "
// >

//     {/* Header */}
// <div className="relative">
//   <header
//     className="
//       w-[90%] md:w-[1152px]
//       self-center ml-4
//       mt-3 md:mt-[-25px]
//       md:ml-[202px]
//       flex items-center justify-center
//       bg-white rounded-[10px]
//       overflow-h[idden
//       opacity-0 translate-y-[-1rem] animate-fade-in
//     "
//   >
//     <h2 className="[font-family:'DM_Sans',Helvetica] font-semibold text-[#004fba] text-xl md:text-4xl text-center mt-4">
//       Built for Growth. Backed by Technology.
//     </h2>
//   </header>

//   {/* Mobile arrow from header to first card */}
//   <img
//     src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
//     alt="arrow"
//     className="md:hidden absolute text-black left-1/2 transform -translate-x-1/2 -bottom-4 mt-[-5px] h-6 w-2"
//   />
// </div>

//       {/* Cards Container */}
//       <div
//         className="
//           relative
//           mt-8
//           flex flex-col gap-6 px-4

//           md:block
//           md:mt-[-1px]
//           md:ml-[290px]
//           md:w-[1004px]
//           md:h-[345px]
//         "
//       >
//         {featureCards.map((card, index) => (
//           <React.Fragment key={index}>
//             <Card
//   ref={(el) => (cardRefs.current[index] = el)}
//   className={`
//     w-[350px]
//     md:w-[calc(94%_-_510px)]
//     px-5 py-2.5
//     md:absolute ${card.position}
//     bg-white rounded-[10px]
//     border border-solid
//     shadow-[4px_4px_4px_#00000040]
//     md:h-[30%]
//     h-[150px]
//    opacity-0 scale-95 translate-y-5
// will-change-transform

//   `}
//   style={{ transitionDelay: card.animationDelay }}
// >
//               <CardContent className="p-0 -mt-4 md:mt-0 w-full">
//                 <h3 className="font-bold text-[#003680] text-xl mb-2 md:-mb-1 md:mt-1 md:text-2xl">
//                   {card.title}
//                 </h3>

//                 <Separator className="w-full h-0.5 my-1 bg-[#003680]" />

//                 <p className="font-semibold text-[#0164e9] text-sm text-justify">
//                   {card.description}
//                 </p>
//               </CardContent>

//               {/* Mobile arrow to next card */}
//               {index < featureCards.length - 1 && (
//                 <img
//                   src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
//                   alt="arrow"
//                   className="md:hidden absolute left-1/2 transform -translate-x-1/2 -bottom-6 mt-[-2px] h-6 w-2"
//                 />
//               )}
//             </Card>
//           </React.Fragment>
//         ))}

//         {/* Lines — desktop only */}
//         <img
//           className="hidden md:block text-black absolute w-[calc(100%_-_735px)] top-16 left-[490px] h-3"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-3.svg"
//         />
//         <img
//           className="hidden md:block absolute top-[70px] right-[255px] w-3 h-9"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
//         />
//         <img
//           className="hidden md:block absolute -top-1 right-[750px] w-4 h-[60px]"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
//         />
//         <img
//           className="hidden md:block absolute w-[calc(100%_-_734px)] top-[195px] left-[244px] h-3"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-5.svg"
//         />
//         <img
//           className="hidden md:block absolute top-[202px] left-[255px] w-3 h-7"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-6.svg"
//         />
//         <img
//           className="hidden md:block absolute w-[calc(100%_-_735px)] top-[250px] left-[490px] h-3"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-7.svg"
//         />
//         <img
//           className="hidden md:block absolute top-[250px] right-[255px] w-3 h-[35px]"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-8.svg"
//         />
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUsSection;

import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "../../ui/LandingHomeUI/card";
import { Separator } from "../../ui/LandingHomeUI/separator";

const featureCards = [
  {
    title: "Career-Centric Approach",
    description:
      "We begin with careers—not content. Every program, tool, and platform is designed to move someone forward in life, not just teach skills.",
    position: "top-[54px] left-0",
  },
  {
    title: "Technology-First Solutions",
    description:
      "We use modern software and data-driven design to build platforms and tools that actually create outcomes.",
    position: "top-[105px] left-[529px]",
  },
  {
    title: "Practical & Scalable",
    description:
      "Real work. Real projects. Real clarity. Because knowledge only matters when it turns into action.",
    position: "top-[230px] left-0",
  },
  {
    title: "End-to-End Expertise",
    description:
      "From internships and tools to software and exposure—we don't offer pieces. We offer the full journey.",
    position: "top-[280px] left-[529px]",
  },
];

const WhyChooseUsSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-gradient-to-b from-[#103B8C] to-[#1E5BBF] md:pr-72 overflow-hidden scroll-mt-44"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-12"
          }`}
        >
          <div className="max-w-4xl mx-auto">
            <header className="w-[90%] md:w-[1152px] mx-auto mt-3 flex items-center justify-center bg-white rounded-[10px] opacity-0 translate-y-[-1rem] animate-fade-in">
              <h2 className="[font-family:'DM_Sans',Helvetica] font-semibold text-[#004fba] text-xl md:text-4xl text-center mt-4">
                Built for Growth. Backed by Technology.
              </h2>
            </header>

            {/* Mobile arrow from header to first card */}
            <img
              src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
              alt="arrow"
              className="md:hidden absolute left-1/2 transform -translate-x-1/2 -bottom-4 h-6 w-2"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="relative mt-8 flex flex-col gap-6 px-4 md:block md:mt-[-1px] md:ml-[290px] md:w-[1004px] md:h-[345px]">
          {featureCards.map((card, index) => (
            <Card
              key={index}
              className={`w-[350px] md:w-[calc(94%_-_510px)] px-5 py-2.5 md:-mt-20 md:absolute ${
                card.position
              } bg-white rounded-[10px] border border-solid shadow-[4px_4px_4px_#00000040] md:h-[30%] h-[150px] transition-all duration-700 ${
                isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-5"
              }`}
            >
              <CardContent className="p-0 -mt-4 md:mt-0 w-full">
                <h3 className="font-bold text-[#003680] text-xl mb-2 md:-mb-1 md:mt-1 md:text-2xl">
                  {card.title}
                </h3>

                <Separator className="w-full h-0.5 my-1 bg-[#003680]" />

                <p className="font-semibold text-[#0164e9] text-sm text-justify">
                  {card.description}
                </p>
              </CardContent>

              {/* Mobile arrow to next card */}
              {index < featureCards.length - 1 && (
                <img
                  src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
                  alt="arrow"
                  className="md:hidden absolute left-1/2 transform -translate-x-1/2 -bottom-6 h-6 w-2"
                />
              )}
            </Card>
          ))}

          {/* Decorative Lines for Desktop */}
          <img
            className="hidden md:block absolute w-[calc(100%_-_735px)] -top-5 left-[490px] h-3 filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-3.svg"
          />
          <img
            className="hidden md:block absolute -top-[13px] right-[255px] w-3 h-9 filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
          />
          <img
            className="hidden md:block absolute -top-20 right-[750px] w-4 h-[60px] filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-4.svg"
          />
          <img
            className="hidden md:block absolute w-[calc(100%_-_734px)] top-[115px] left-[244px] h-3 filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-5.svg"
          />
          <img
            className="hidden md:block absolute top-[122px] left-[255px] w-3 h-7 filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-6.svg"
          />
          <img
            className="hidden md:block absolute w-[calc(100%_-_735px)] top-[170px] left-[490px] h-3 filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-7.svg"
          />
          <img
            className="hidden md:block absolute top-[170px] right-[255px] w-3 h-[35px] filter brightness-10"
            src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/line-8.svg"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
