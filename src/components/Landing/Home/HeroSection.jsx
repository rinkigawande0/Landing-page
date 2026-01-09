// import React from "react";
// import { Button } from "../../ui/LandingHomeUI/button";

// const HeroSection = ({ scrollToSection }) => {
//   return (
//     <>
//       <section className="relative flex-1 min-h-[600px] md:min-h-[800px] lg:min-h-[1024px] bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,110,255,1)_100%)] overflow-hidden">
//         {/* Perspective grid image */}
//         <img
//           className="
//             absolute left-0
//             bottom-2 md:bottom-40
//             w-full
//             h-[200px] md:h-[345px]
//             object-cover
//           "
//           alt="Perspective grid"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/perspective-grid.png"
//         />

//         {/* Group image */}
//         <img
//           className="
//             absolute left-0
//             top-48 md:top-4
//             w-full
//             h-[420px] sm:h-[520px] md:h-[1100px]
//             object-cover
//             object-center
//             z-0
//             animate-fade-in
//           "
//           alt="Group"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/group-1.png"
//         />

//         {/* Content */}
//         <div
//           className="
//             relative z-10
//             flex flex-col items-center justify-center
//             px-4
//             pt-32 md:pt-[190px]
//             pb-40 md:pb-[500px]
//             text-center
//           "
//         >
//           {/* Heading */}
//           <h1
//             className="
//               max-w-[787px]
//               font-['DM_Sans']
//               font-bold
//               text-[#0f2f80]
//               text-3xl sm:text-4xl md:text-[46px]
//               leading-tight md:leading-normal
//               opacity-0 translate-y-[-1rem]
//               animate-fade-in -mt-5 md:mt-0
//             "
//           >
//             We Build Careers That Matter. And Software That Makes It Possible.
//           </h1>

//           {/* Description */}
//           <p
//             className="
//               max-w-[831px]
//               mt-6 md:mt-[27px]
//               font-['Inter']
//               text-[#475569]
//               text-sm sm:text-base md:text-xl
//               leading-relaxed
//               opacity-0 translate-y-[-1rem]
//               animate-fade-in
//             "
//           >
//             IQ Paths is a career and technology ecosystem—where learning, tools,
//             internships, and custom software come together to help people and
//             organizations grow with real outcomes.
//           </p>

//           {/* CTA */}
//           <Button
//             onClick={scrollToSection}
//             className="
//               group relative overflow-hidden
//               mt-4 sm:mt-10 md:mt-12
//               px-4 sm:px-6 md:px-8
//               py-2 sm:py-3 md:py-4
//               rounded-full cursor-pointer
//               bg-transparent
//               border border-[#0f2f80]
//               shadow-[2px_4px_4px_rgba(0,0,0,0.25)]
//               transition-all duration-300
//             "
//           >
//             {/* expanding background */}
//             <span
//               className="
//                 absolute left-0 top-0
//                 h-full w-[40px] sm:w-[48px] md:w-[56px]
//                 rounded-full
//                 bg-[#1e5eff]
//                 transition-all duration-300
//                 group-hover:w-full
//                 group-hover:bg-[#0b1d3a]
//               "
//             />

//             {/* text + arrow */}
//             <span
//               className="
//                 relative z-10
//                 flex items-center gap-1.5 sm:gap-2
//                 font-['Inter']
//                 font-semibold
//                 tracking-[0.1em] sm:tracking-[0.15em]
//                 uppercase
//                 text-[#0f2f80]
//                 group-hover:text-white
//                 text-xs sm:text-sm md:text-base
//               "
//             >
//               Explore Our Solutions
//               <svg
//                 width="12"
//                 height="9"
//                 viewBox="0 0 13 10"
//                 className="
//                   stroke-current
//                   transition-transform duration-300
//                   -translate-x-1
//                   group-hover:translate-x-0
//                 "
//                 fill="none"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M1,5 L11,5" />
//                 <polyline points="8 1 12 5 8 9" />
//               </svg>
//             </span>
//           </Button>
//         </div>
//       </section>
//     </>
//   );
// };

// export default HeroSection;

// import React, { useState, useEffect } from "react";

// const HeroSection = ({ scrollToSection }) => {
//   const [animationStage, setAnimationStage] = useState("intro");
//   const [currentLine, setCurrentLine] = useState(0);
//   const [showContent, setShowContent] = useState(false);

//   useEffect(() => {
//     if (animationStage === "intro") {
//       if (currentLine) {
//         const lineTimer = setTimeout(() => {
//           setCurrentLine(currentLine + 1);
//         }, 800);
//         return () => clearTimeout(lineTimer);
//       } else {
//         const logoTimer = setTimeout(() => {
//           setAnimationStage("logo");
//         }, 500);
//         return () => clearTimeout(logoTimer);
//       }
//     }

//     if (animationStage === "logo") {
//       const moveTimer = setTimeout(() => {
//         setAnimationStage("moving");
//       }, 2000);
//       return () => clearTimeout(moveTimer);
//     }

//     if (animationStage === "moving") {
//       const contentTimer = setTimeout(() => {
//         setAnimationStage("content");
//         setShowContent(true);
//       }, 1500);
//       return () => clearTimeout(contentTimer);
//     }
//   }, [animationStage, currentLine]);

//   return (
//     <>

//       <section className="relative flex-1 min-h-[600px] md:min-h-[800px] lg:min-h-[1024px] bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,110,255,1)_100%)] overflow-hidden">
//         {/* Perspective grid image */}
//         <img
//           className="
//             absolute left-0
//             bottom-2 md:bottom-40
//             w-full
//             h-[200px] md:h-[440px]
//             object-cover
//           "
//           alt="Perspective grid"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/perspective-grid.png"
//         />

//         {/* Group image */}
//         <img
//           className="
//             absolute left-0
//             top-48 md:top-4
//             w-full
//             h-[420px] sm:h-[520px] md:h-[1100px]
//             object-cover
//             object-center
//             z-0
//             animate-fade-in
//           "
//           alt="Group"
//           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/group-1.png"
//         />

//         {/* <section className="relative min-h-screen bg-white overflow-hidden"> */}
//         <div className="absolute inset-0 pointer-events-none z-0">
//           {/* Grid */}
//           <div
//             className="absolute inset-0 opacity-10"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(30,94,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(30,94,255,0.15) 1px, transparent 1px)",
//               backgroundSize: "50px 50px",
//             }}
//           />

//           {/* Circles */}
//           {/* <div className="absolute top-20 right-1/4 w-[420px] h-[420px] bg-blue-300 opacity-40 rounded-full blur-3xl animate-pulse" /> */}
//           {/* <div
//             className="absolute bottom-40 left-1/4 w-[420px] h-[420px] bg-blue-400 opacity-30 rounded-full blur-3xl animate-pulse"
//             style={{ animationDelay: "1s" }}
//           /> */}
//         </div>

//         <div
//           className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
//             showContent
//               ? "opacity-100 translate-y-0"
//               : "opacity-0 translate-y-10"
//           }`}
//         >
//           <div className="flex flex-col items-center justify-center min-h-screen text-center pt-32">
//             <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50 border border-blue-200 mb-6">
//               <div className="flex items-center gap-1.5">
//                 <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
//                 <div
//                   className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"
//                   style={{ animationDelay: "0.2s" }}
//                 />
//                 <div
//                   className="w-1 h-1 rounded-full bg-blue-300 animate-pulse"
//                   style={{ animationDelay: "0.4s" }}
//                 />
//               </div>
//               <span className="text-sm font-semibold text-blue-900">
//                 Enterprise Software Solutions
//               </span>
//             </div>

//             {/* <h1 className="max-w-6xl font-bold text-slate-900 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"> */}
//             <h1 className="max-w-6xl font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">

//               We Build Tech That Moves Fast —{" "}
//               {/* <span className="relative inline-block text-blue-600"> */}
//                 <span className="relative inline-block text-blue-300">

//                 Clean Systems. Smart Solutions. Real Impact.
//                 <svg
//                   className="absolute -bottom-2 left-0 w-full h-3"
//                   viewBox="0 0 400 12"
//                   fill="none"
//                 >
//                   {/* <path
//                     d="M2 10C100 5 200 2 300 2C350 2 380 5 398 10"
//                     stroke="#1E5EFF"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   /> */}
//                 </svg>
//               </span>
//             </h1>

//             {/* <p className="max-w-3xl text-slate-600 text-lg md:text-xl leading-relaxed mb-10"> */}
//             <p className="max-w-3xl text-blue-100 text-lg md:text-xl leading-relaxed mb-10">

//               IQ Paths is a technology company creating modern digital solutions
//               for real-world problems. We focus on building scalable systems,
//               clean architectures, and technology that works seamlessly in
//               production — not just in theory.
//             </p>

//             <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm">
//               {/* <div className="flex items-center gap-2 text-slate-700"> */}
//               <div className="flex items-center gap-2 text-blue-100">

//                 <svg
//                   className="w-5 h-5 text-green-500"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span>AI-Powered Insights</span>
//               </div>
//               <div className="flex items-center gap-2 text-blue-100">
//                 <svg
//                   className="w-5 h-5 text-green-500"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span>Cloud-Native Platform</span>
//               </div>
//               <div className="flex items-center gap-2 text-blue-100">
//                 <svg
//                   className="w-5 h-5 text-green-500"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span>Enterprise Security</span>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
//               <button
//                 onClick={scrollToSection}
//                 className="group px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
//               >
//                 Explore Our Solutions
//                 <svg
//                   className="w-5 h-5 group-hover:translate-x-1 transition-transform"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M17 8l4 4m0 0l-4 4m4-4H3"
//                   />
//                 </svg>
//               </button>

//               {/* <button className="px-8 py-4 rounded-lg font-semibold text-slate-700 bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-blue-300 transition-all duration-300">
//                 Schedule a Demo
//               </button> */}
//             </div>

//             <div className="w-full max-w-4xl">
//               <p className="text-xs font-semibold text-blue-100 mb-6 uppercase tracking-widest">
//                 Our Technology Expertise
//               </p>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
//                   <svg
//                     className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
//                     />
//                   </svg>
//                   <p className="font-semibold text-slate-900 text-sm">
//                     Cloud Infrastructure
//                   </p>
//                   <p className="text-xs text-slate-500 mt-1">
//                     Scalable Solutions
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
//                   <svg
//                     className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
//                     />
//                   </svg>
//                   <p className="font-semibold text-slate-900 text-sm">
//                     AI & Analytics
//                   </p>
//                   <p className="text-xs text-slate-500 mt-1">
//                     Data-Driven Insights
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
//                   <svg
//                     className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                     />
//                   </svg>
//                   <p className="font-semibold text-slate-900 text-sm">
//                     API Integration
//                   </p>
//                   <p className="text-xs text-slate-500 mt-1">
//                     Seamless Connectivity
//                   </p>
//                 </div>

//                 <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
//                   <svg
//                     className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//                     />
//                   </svg>
//                   <p className="font-semibold text-slate-900 text-sm">
//                     Security First
//                   </p>
//                   <p className="text-xs text-slate-500 mt-1">
//                     Enterprise Grade
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="w-full max-w-4xl mt-12 mb-10 pt-12 border-t border-slate-200">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 <div className="text-center">
//                   <div className="text-5xl font-bold text-blue-50 mb-2">
//                     500+
//                   </div>
//                   {/* <div className="text-sm text-slate-600">
//                     Enterprise Clients
//                   </div> */}
//                   <div className="text-sm text-blue-50">Enterprise Clients</div>

//                 </div>
//                 <div className="text-center">
//                   <div className="text-5xl font-bold text-blue-50 mb-2">
//                     99.9%
//                   </div>
//                   <div className="text-sm text-blue-50">System Uptime</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="text-5xl font-bold text-blue-50 mb-2">
//                     24/7
//                   </div>
//                   <div className="text-sm text-blue-50">Premium Support</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <style>{`
//         @keyframes logoAppear {
//           from {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         @keyframes letterPop {
//           0% {
//             opacity: 0;
//             transform: translateY(20px) scale(0.8);
//           }
//           50% {
//             transform: translateY(-10px) scale(1.2);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }

//         @keyframes fadeIn {
//           to {
//             opacity: 1;
//           }
//         }

//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateX(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default HeroSection;

import React, { useState, useEffect, useRef } from "react";

const HeroSection = ({ scrollToSection }) => {
  const [showContent, setShowContent] = useState(false);
  const headingRef = useRef(null);

useEffect(() => {
  const textEl = headingRef.current?.querySelector(".letters");
  if (!textEl) return;

  const text = textEl.textContent;

  textEl.innerHTML = text
    .split("")
    .map(
      (char, i) =>
        `<span class="letter" style="animation-delay:${i * 40}ms">${
          char === " " ? "&nbsp;" : char
        }</span>`
    )
    .join("");

    

  const letters = textEl.querySelectorAll(".letter");
  // Total animation time calculate karo
  const totalDuration = letters.length * 40 + 600;

  //  Animation ke baad content show karo
  const timer = setTimeout(() => {
    setShowContent(true);
  }, totalDuration);

  return () => clearTimeout(timer);
}, []);

  return (
    <>
      {/* <section className="relative flex-1 min-h-[600px] md:min-h-[800px] lg:min-h-[1024px] bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,110,255,1)_100%)] overflow-hidden"> */}

 <section className="relative flex-1 min-h-[600px] md:min-h-[800px] lg:min-h-[1024px] bg-gradient-to-b from-[#0A2A66] to-[#103B8C] overflow-hidden">


        {/* Perspective grid image */}
        <img
          className="
            absolute left-0
            bottom-2 md:bottom-40
            w-full
            h-[200px] md:h-[440px]
            object-cover
          "
          alt="Perspective grid"
          src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/perspective-grid.png"
        />

        {/* Group image */}
        <img
          className="
            absolute left-0
            top-48 md:top-4
            w-full
            h-[420px] sm:h-[520px] md:h-[1100px]
            object-cover
            object-center
            z-0
            animate-fade-in
          "
          alt="Group"
          src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/group-1.png"
        />

        {/* <section className="relative min-h-screen bg-white overflow-hidden"> */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(30,94,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(30,94,255,0.15) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

        
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col items-center justify-center min-h-screen text-center pt-32">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50 border border-blue-200 mb-6">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <div
                  className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                />
                <div
                  className="w-1 h-1 rounded-full bg-blue-300 animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
              <span className="text-sm font-semibold text-blue-900">
                Enterprise Software Solutions
              </span>
            </div>

            {/* <h1 className="max-w-6xl font-bold text-slate-900 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"> */}
            <h1
              ref={headingRef}
              className="max-w-6xl font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text_box"
            >
              <span className="text-wrapper">
                <span className="letters">
                  We Build Tech That Moves Fast —{" "}    Clean Systems. Smart
                  Solutions. Real Impact.
                </span>
              </span>
            </h1>

            {/* <p className="max-w-3xl text-slate-600 text-lg md:text-xl leading-relaxed mb-10"> */}
            <p className="max-w-3xl text-blue-100 text-lg md:text-xl leading-relaxed mb-10">
              IQ Paths is a technology company creating modern digital solutions
              for real-world problems. We focus on building scalable systems,
              clean architectures, and technology that works seamlessly in
              production — not just in theory.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm">
              {/* <div className="flex items-center gap-2 text-slate-700"> */}
              <div className="flex items-center gap-2 text-blue-100">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>AI-Powered Insights</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Cloud-Native Platform</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Enterprise Security</span>
              </div>
            </div>


            <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
              <button
                onClick={scrollToSection}
                className="group px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                Explore Our Solutions
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>

            <div className="w-full max-w-4xl">
              <p className="text-xs font-semibold text-blue-100 mb-6 uppercase tracking-widest">
                Our Technology Expertise
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
                  <svg
                    className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                  </svg>
                  <p className="font-semibold text-slate-900 text-sm">
                    Cloud Infrastructure
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Scalable Solutions
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
                  <svg
                    className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  <p className="font-semibold text-slate-900 text-sm">
                    AI & Analytics
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Data-Driven Insights
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
                  <svg
                    className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="font-semibold text-slate-900 text-sm">
                    API Integration
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Seamless Connectivity
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
                  <svg
                    className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <p className="font-semibold text-slate-900 text-sm">
                    Security First
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Enterprise Grade
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-4xl mt-12 mb-10 pt-12 border-t border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-50 mb-2">
                    500+
                  </div>
                  {/* <div className="text-sm text-slate-600">
                    Enterprise Clients
                  </div> */}
                  <div className="text-sm text-blue-50">Enterprise Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-50 mb-2">
                    99.9%
                  </div>
                  <div className="text-sm text-blue-50">System Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-50 mb-2">
                    24/7
                  </div>
                  <div className="text-sm text-blue-50">Premium Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes logoAppear {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes letterPop {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.8);
          }
          50% {
            transform: translateY(-10px) scale(1.2);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .text_box {
  position: relative;
}

.text-wrapper {
  display: inline-block;
  overflow: hidden;
}

.letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px) scale(0.8);
  animation: letterPop 0.6s ease forwards;
  text-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.5),
    0 0 12px rgba(59, 130, 246, 0.6);
}


      `}</style>
    </>
  );
};

export default HeroSection;
