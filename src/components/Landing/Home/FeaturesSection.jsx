// import React, { useEffect, useState } from "react";

// /* =====================
//    EVENTS DATA
// ===================== */
// const eventsData = [
//   {
//     title: "Mind Matrix",
//     desc: "Mind Matrix is designed to sharpen analytical thinking, creativity, and problem-solving skills through engaging activities and thought-provoking challenges.",
//     bullets: [
//       "Critical & logical thinking activities",
//       "Brainstorming & ideation sessions",
//       "Creative problem-solving tasks",
//       "Decision-making skill enhancement",
//     ],
//     slides: [
//       "/src/assets/LandingPage/Events/Mind Matrix/1.JPG",
//       "/src/assets/LandingPage/Events/Mind Matrix/2.JPG",
//       "/src/assets/LandingPage/Events/Mind Matrix/3.JPG",
//       "/src/assets/LandingPage/Events/Mind Matrix/4.JPG",
//       "/src/assets/LandingPage/Events/Mind Matrix/5.JPG",
//     ],
//   },
//   {
//     title: "CC AWS",
//     desc: "CC AWS focuses on cloud computing fundamentals and hands-on exposure to Amazon Web Services. Participants learn core cloud concepts through practical demonstrations.",
//     bullets: [
//       "Introduction to cloud computing",
//       "AWS services overview",
//       "Hands-on cloud labs",
//       "Industry-relevant cloud skills",
//     ],
//     slides: [
//       "/src/assets/LandingPage/Events/CC AWS/1.JPG",
//       "/src/assets/LandingPage/Events/CC AWS/2.JPG",
//       "/src/assets/LandingPage/Events/CC AWS/3.JPG",
//       "/src/assets/LandingPage/Events/CC AWS/4.jpg",
//       "/src/assets/LandingPage/Events/CC AWS/5.JPG",
//     ],
//   },
//   {
//     title: "ASC Event",
//     desc: "ASC Event encourages leadership, collaboration, and technical growth through workshops, team activities, and interactive learning sessions.",
//     bullets: [
//       "Leadership & personality development",
//       "Team collaboration activities",
//       "Technical & non-technical workshops",
//       "Interactive learning experiences",
//     ],
//     slides: [
//       "/src/assets/LandingPage/Events/ASC Event/1.JPG",
//       "/src/assets/LandingPage/Events/ASC Event/2.JPG",
//       "/src/assets/LandingPage/Events/ASC Event/3.jpg",
//       "/src/assets/LandingPage/Events/ASC Event/4.JPG",
//       "/src/assets/LandingPage/Events/ASC Event/5.JPG",
//     ],
//   },
//   {
//     title: "Oriental",
//     desc: "Oriental Event provides students with academic and industry exposure through seminars, expert talks, and project-based learning initiatives.",
//     bullets: [
//       "Expert-led seminars & sessions",
//       "Academic & industry interaction",
//       "Project-based learning exposure",
//       "Career-oriented guidance",
//     ],
//     slides: [
//       "/src/assets/LandingPage/Events/Oriental/1.jpeg",
//       "/src/assets/LandingPage/Events/Oriental/2.jpeg",
//       "/src/assets/LandingPage/Events/Oriental/3.jpeg",
//       "/src/assets/LandingPage/Events/Oriental/4.jpeg",
//       "/src/assets/LandingPage/Events/Oriental/5.jpeg",
//     ],
//   },
// ];

// /* =====================
//    MAIN SECTION
// ===================== */
// const FeaturesSection = () => {
//   const [eventIndex, setEventIndex] = useState(0);
//   const [prevEventIndex, setPrevEventIndex] = useState(null);
//   const [slideIndex, setSlideIndex] = useState(0);
//   const [direction, setDirection] = useState("right");
//   const [isEventPaused, setIsEventPaused] = useState(false);
//   const currentEvent = eventsData[eventIndex];
//   const autoSlideTime = 12000;

//   /* NEXT CARD */
//   const handleNextEvent = () => {
//     setDirection("right");
//     setPrevEventIndex(eventIndex);
//     setSlideIndex(0);
//     setEventIndex((prev) => (prev === eventsData.length - 1 ? 0 : prev + 1));
//   };

//   /* PREVIOUS CARD */
//   const handlePrevEvent = () => {
//     setDirection("left");
//     setPrevEventIndex(eventIndex);
//     setSlideIndex(0);
//     setEventIndex((prev) => (prev === 0 ? eventsData.length - 1 : prev - 1));
//   };

//   /* IMAGE SLIDESHOW */
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSlideIndex((prev) =>
//         prev === currentEvent.slides.length - 1 ? 0 : prev + 1
//       );
//     }, 3000);

//     return () => clearInterval(timer);
//   }, [eventIndex, currentEvent.slides.length]);

//   /* EVENT AUTO CHANGE */
//   useEffect(() => {
//     if (isEventPaused) return;

//     const autoTimer = setInterval(() => {
//       setDirection("right");
//       setPrevEventIndex(eventIndex);
//       setSlideIndex(0);

//       setEventIndex((prev) => (prev === eventsData.length - 1 ? 0 : prev + 1));
//     }, autoSlideTime);

//     return () => clearInterval(autoTimer);
//   }, [isEventPaused]);

//   /* RESET PREVIOUS CARD */
//   useEffect(() => {
//     const t = setTimeout(() => setPrevEventIndex(null), 800);
//     return () => clearTimeout(t);
//   }, [eventIndex]);

//   return (
//     // <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(0,62,144,1)_0%,rgba(113,174,255,1)_100%)] md:py-26 py-28">
//     <section className="relative overflow-hidden
// bg-[linear-gradient(180deg,#fdfefe_0%,#f1f3f7_100%)]
// md:py-26 py-28">

//       {/* <section
//   className="
//     relative overflow-hidden
//     bg-[linear-gradient(180deg,#357fe5_0%,#71aeff_100%)]
//     py-28
//   "
// > */}
//       {/* HEADING */}

//       <div className="relative max-w-[1350px] mx-auto px-6 flex flex-col items-center text-center text-white mb-20">
//         {/* NEW SUBTITLE (was heading) */}
//         <p className="mt-4 text-md w-[300px] md:w-[500px] md:text-xl font-semibold uppercase tracking-wider text-white/90">
//           <span className="relative inline-block after:content-[''] after:block after:mx-auto after:mt-1 after:h-[2px] after:w-20 after:bg-white/80">
//             Glimpses of Events & Programs
//           </span>
//         </p>

//         {/* NEW MAIN HEADING (was subtitle) */}
//         <h2 className="md:text-4xl text-3xl font-bold tracking-tight w-[350px] md:w-[800px] text-white mt-1 text-center">
//           Moments That Reflect Learning in Action
//         </h2>

//         {/* Description */}
//         <p className="mt-2 max-w-[1072px] text-white/85 text-sm sm:text-base leading-relaxed">
//           Learning transforms when people collaborate, try, practice, and build.
//           Our events, workshops, and programs are designed to create those
//           moments.
//         </p>
//       </div>

//       {/* CARD WRAPPER */}
//       <div className="relative max-w-[1350px] mx-auto  p-2 md:px-4 sm:px-6 min-h-[600px]  sm:min-h-[620px] lg:h-[400px]">
//         {/* PREVIOUS CARD (GOING OUT) */}
//         {prevEventIndex !== null && (
//           <div
//             key={`prev-${prevEventIndex}`}
//             className={`hidden lg:block  relative lg:absolute inset-0 rounded-[24px] sm:rounded-[48px]
// bg-[linear-gradient(135deg,rgba(120,170,255,0.25),rgba(40,100,200,0.25))]
// backdrop-blur-2xl
// border border-[rgba(173,184,201,0.25)]
// shadow-[0_30px_80px_rgba(0,60,140,0.25)]
// pointer-events-none z-0
// ${direction === "right" ? "animate-cardOutLeft" : "animate-cardOutRight"}`}
//           />
//         )}

//         {/* CURRENT CARD */}
//         <div
//           key={eventIndex}
//           onMouseEnter={() => setIsEventPaused(true)}
//           onMouseLeave={() => setIsEventPaused(false)}
//           className={` absolute inset-0 rounded-[24px] sm:rounded-[48px]
//     bg-[linear-gradient(135deg,rgba(120,170,255,0.35),rgba(40,100,200,0.35))] md:h-[580px]
//     backdrop-blur-2xl
//     border-[3px] sm:border-[4px] border-blue-400
//     shadow-[0_20px_40px_rgba(0,0,0,0.35),0_0_60px_rgba(120,170,255,0.35)]
//     overflow-hidden z-10
// `}
//         >
//           {/* CONTROLS */}
//          <div
//   className="
//     absolute
//     bottom-4 sm:bottom-8
//     left-1/2 -translate-x-1/2
//     lg:left-auto lg:right-8 lg:translate-x-0
//     flex gap-3 z-20
//   "
// >
//   <button
//     onClick={handlePrevEvent}
//     className="w-9 h-9 sm:w-11 sm:h-11 rounded-full
//       bg-transparent border border-gray
//       flex items-center justify-center
//       hover:bg-white/10 transition cursor-pointer"
//   >
//     ◀
//   </button>

//   <button
//     onClick={handleNextEvent}
//     className="w-9 h-9 sm:w-11 sm:h-11 rounded-full
//       bg-transparent border border-gray
//       flex items-center justify-center
//       hover:bg-white/10 transition cursor-pointer"
//   >
//     ▶
//   </button>
// </div>

//          <div
//   key={eventIndex}
//   className={`flex flex-col lg:flex-row h-full
//     ${direction === "right" ? "animate-innerInRight" : "animate-innerInLeft"}
//   `}
// >

//             {/* IMAGE */}
//             <div className="relative w-full lg:w-3/5 h-[240px] sm:h-[300px] lg:h-[460px] p-4 sm:p-6 lg:p-8 m-0 lg:m-9">

//               {currentEvent.slides.map((img, i) => (
//                 <img
//                   key={i}
//                   src={img}
//                   alt={currentEvent.title}
//                   className={`absolute inset-0 sm:p-1 w-[400px] md:w-[750px] h-[300px] md:h-[510px] object-cover
//     rounded-[20px] sm:rounded-[32px]
//     transition-opacity duration-700
//     ${i === slideIndex ? "opacity-100" : "opacity-0"}`}
//                 />
//               ))}
//             </div>

//             {/* CONTENT */}
//             <div
//               className="w-full lg:w-1/2 px-6 sm:px-10 lg:px-16 sm:py-10 lg:py-20
//       text-white flex flex-col justify-center gap-4 sm:gap-6"
//             >
//               <h3 className="text-2xl md:ml-4 md:mt-16 sm:text-3xl lg:text-4xl mt-16 font-bold">
//                 {currentEvent.title}
//               </h3>

//               <p className="text-sm sm:text-base md:-mt-12 -mt-8 md:ml-7 ml-2 lg:text-lg text-white/90 max-w-xl">
//                 {currentEvent.desc}
//               </p>

//               <ul className="space-y-3 md:-mt-4 -mt-6 md:ml-5 ml-0 py-3 sm:space-y-3 text-sm sm:text-base lg:text-lg text-white/90">
//                 {currentEvent.bullets.map((b, i) => (
//                   <li key={i} className="flex gap-3">
//                     <span className="mt-2 w-2 h-2 bg-white/80 rounded-full" />
//                     {b}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturesSection;

import React, { useEffect, useState } from "react";
import img1 from "../../../assets/LandingPage/Events/Oriental/1.jpeg";
import img2 from "../../../assets/LandingPage/Events/Oriental/2.jpeg";
import img3 from "../../../assets/LandingPage/Events/Oriental/3.jpeg";
import img4 from "../../../assets/LandingPage/Events/Oriental/4.jpeg";
import img5 from "../../../assets/LandingPage/Events/Oriental/5.jpeg";
import img6 from "../../../assets/LandingPage/Events/ASC Event/1.JPG";
import img7 from "../../../assets/LandingPage/Events/ASC Event/2.JPG";
import img8 from "../../../assets/LandingPage/Events/ASC Event/3.jpg";
import img9 from "../../../assets/LandingPage/Events/ASC Event/4.JPG";
import img10 from "../../../assets/LandingPage/Events/ASC Event/5.JPG";
import img11 from "../../../assets/LandingPage/Events/CC AWS/1.JPG";
import img12 from "../../../assets/LandingPage/Events/CC AWS/2.JPG";
import img13 from "../../../assets/LandingPage/Events/CC AWS/3.JPG";
import img14 from "../../../assets/LandingPage/Events/CC AWS/4.jpg";
import img15 from "../../../assets/LandingPage/Events/CC AWS/5.JPG";
import img16 from "../../../assets/LandingPage/Events/Mind Matrix/1.JPG";
import img17 from "../../../assets/LandingPage/Events/Mind Matrix/2.JPG";
import img18 from "../../../assets/LandingPage/Events/Mind Matrix/3.JPG";
import img19 from "../../../assets/LandingPage/Events/Mind Matrix/4.JPG";
import img20 from "../../../assets/LandingPage/Events/Mind Matrix/5.JPG";


const eventsData = [
  {
    title: "Mind Matrix",
    desc: "Mind Matrix is designed to sharpen analytical thinking, creativity, and problem-solving skills through engaging activities and thought-provoking challenges.",
    bullets: [
      "Critical & logical thinking activities",
      "Brainstorming & ideation sessions",
      "Creative problem-solving tasks",
      "Decision-making skill enhancement",
    ],
    color: "from-purple-600 to-purple-800",
    images: [
      img16,img17,img18,img19,img20
    ],
  },
  {
    title: "CC AWS",
    desc: "CC AWS focuses on cloud computing fundamentals and hands-on exposure to Amazon Web Services. Participants learn core cloud concepts through practical demonstrations.",
    bullets: [
      "Introduction to cloud computing",
      "AWS services overview",
      "Hands-on cloud labs",
      "Industry-relevant cloud skills",
    ],
    color: "from-blue-600 to-blue-800",
    images: [
     img11,img12,img13,img14,img15
    ],
  },
  {
    title: "ASC Event",
    desc: "ASC Event encourages leadership, collaboration, and technical growth through workshops, team activities, and interactive learning sessions.",
    bullets: [
      "Leadership & personality development",
      "Team collaboration activities",
      "Technical & non-technical workshops",
      "Interactive learning experiences",
    ],
    color: "from-pink-600 to-pink-800",
    images: [
      img6,
      img7,img8,img9,img10
    ],
  },
  {
    title: "Oriental",
    desc: "Oriental Event provides students with academic and industry exposure through seminars, expert talks, and project-based learning initiatives.",
    bullets: [
      "Expert-led seminars & sessions",
      "Academic & industry interaction",
      "Project-based learning exposure",
      "Career-oriented guidance",
    ],
    color: "from-indigo-600 to-indigo-800",
    images: [
      img1,
      img2,
      img3,
      img4,
      img5,
    ],
  },
];

const FeaturesSection = () => {
  const [eventIndex, setEventIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState("next");
  const currentEvent = eventsData[eventIndex];
  const [imageIndex, setImageIndex] = useState(0);

  const handleNext = () => {
    if (isAnimating) return;
    setDirection("next");
    setIsAnimating(true);
    setTimeout(() => {
      setEventIndex((prev) => (prev === eventsData.length - 1 ? 0 : prev + 1));
      setIsAnimating(false);
    }, 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setDirection("prev");
    setIsAnimating(true);
    setTimeout(() => {
      setEventIndex((prev) => (prev === 0 ? eventsData.length - 1 : prev - 1));
      setIsAnimating(false);
    }, 500);
  };

  const goToEvent = (index) => {
    if (isAnimating || index === eventIndex) return;
    setDirection(index > eventIndex ? "next" : "prev");
    setIsAnimating(true);
    setTimeout(() => {
      setEventIndex(index);
      setIsAnimating(false);
    }, 500);
  };

  useEffect(() => {
  const eventTimer = setInterval(() => {
    handleNext();
  }, 8000); // 8 sec per event

  return () => clearInterval(eventTimer);
}, [eventIndex]);

useEffect(() => {
  // if (isAnimating) return;
  const timer = setInterval(() => {
    setImageIndex((prev) =>
      prev === currentEvent.images.length - 1 ? 0 : prev + 1
    );
  }, 3000);
  return () => clearInterval(timer);
}, [eventIndex, currentEvent]);


  useEffect(() => {
    setImageIndex(0);
  }, [eventIndex]);

  return (
    // <section className="relative min-h-screen bg-white py-24 px-4 md:px-8 lg:px-16 overflow-hidden">

//     <section className="relative min-h-screen
// bg-gradient-to-b from-blue-50 via-blue-50/40 to-white
// py-24 px-4 md:px-8 lg:px-16 overflow-hidden">

 <section className="relative 
bg-gradient-to-b from-[#BFDBFE] to-[#DBEAFE] 
py-24 px-4 md:px-8 lg:px-16 overflow-hidden">


      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-purple-100 to-transparent opacity-30 rounded-bl-full"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-100 to-transparent opacity-30 rounded-tr-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider mb-4">
              Glimpses of Events & Programs
            </p>
            {/* <h2 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight">
              Moments That Reflect Learning in Action
            </h2> */}
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-snug">
  Moments That Reflect Learning in{" "}
  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
   Action.
  </span>
</h2>
            <div className="w-20 h-1 bg-blue-600 mb-8"></div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Learning transforms when people collaborate, try, practice, and
              build. Our events, workshops, and programs are designed to create
              those moments.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side - Image */}
         <div
  className={`lg:col-span-7 relative transition-all duration-500 ease-in-out
    ${
      isAnimating
        ? "opacity-0 -translate-x-16"
        : "opacity-100 translate-x-0"
    }
  `}
>

            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              {/* Image with gradient overlay */}
              <div
  className={`absolute inset-0 transition-all duration-500 ease-in-out
    ${
      isAnimating
        ? "opacity-0 -translate-x-14 scale-95"
        : "opacity-100 translate-x-0 scale-100"
    }
  `}
>


                <img
                  src={currentEvent.images[imageIndex]}
                  alt={currentEvent.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />

                {/* <div
                  className={`absolute inset-0 bg-gradient-to-br ${currentEvent.color} opacity-40`}
                ></div> */}
              </div>

        

              {/* Navigation dots overlay */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                <div className="flex gap-2">
                  {eventsData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToEvent(idx)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === eventIndex
                          ? "w-12 bg-white"
                          : "w-8 bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Go to event ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Arrow buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    disabled={isAnimating}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors flex items-center justify-center text-white disabled:opacity-50"
                    aria-label="Previous event"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={isAnimating}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors flex items-center justify-center text-white disabled:opacity-50"
                    aria-label="Next event"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
         <div className="lg:col-span-5 ml-8 flex items-center">
 <div
  className={`w-full max-w-xl transition-all duration-500 ease-in-out
    ${
      isAnimating
        ? "opacity-0 translate-x-16"
        : "opacity-100 translate-x-0"
    }
  `}
>

    {/* Event title */}
    <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 text-center lg:text-left">
      {currentEvent.title}
    </h3>

    {/* Colored line */}
    <div
      className={`h-1 w-16 bg-gradient-to-r ${currentEvent.color} mb-6 mx-auto lg:mx-0`}
    ></div>

    {/* Description */}
    <p className="text-lg text-gray-600 leading-relaxed mb-8 text-center lg:text-left">
      {currentEvent.desc}
    </p>

    {/* Bullets */}
<div className="-space-y-2">
  {currentEvent.bullets.map((bullet, idx) => (
    <div
      key={idx}
      className="flex items-start gap-2"
    >
      <div
        className={`mt-[16px] ml-8 w-4 h-4 rounded-full bg-gradient-to-br ${currentEvent.color} flex items-center justify-center flex-shrink-0`}
      >
        <svg
          className="w-2.5 h-2.5 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <p className="text-gray-700 leading-tight text-[15px]">
        {bullet}
      </p>
    </div>
  ))}
</div>


    {/* Event counter */}
    <div className="mt-8 pt-8 border-t border-gray-200 text-center lg:text-left">
      <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">
        Event {eventIndex + 1} of {eventsData.length}
      </p>
    </div>
  </div>
</div>

        </div>

        {/* Bottom timeline - Desktop only */}
        <div className="hidden lg:block mt-20 pt-12 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-8">
            {eventsData.map((event, idx) => (
              <button
                key={idx}
                onClick={() => goToEvent(idx)}
                className={`text-left transition-all duration-300 ${
                  idx === eventIndex
                    ? "opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center text-white text-sm font-bold`}
                  >
                    {idx + 1}
                  </div>
                  <div
                    className={`flex-1 h-px ${
                      idx === eventIndex ? "bg-purple-600" : "bg-gray-300"
                    }`}
                  ></div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">
                  {event.title}
                </h4>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {event.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;
