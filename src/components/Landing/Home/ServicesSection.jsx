// import React, { useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { Card, CardContent } from "../../ui/LandingHomeUI/card";
// import { motion, useInView } from "framer-motion";

// const serviceCards = [
//   {
//     id: 1,
//     title: "Custom Software Development",
//     description:
//       "Designing and building scalable, secure, and efficient software solutions tailored to business needs.",
//     bullets: [
//       "Web and application development",
//       "Enterprise-grade solutions",
//       "Performance-driven, modern tech stacks",
//     ],
//     bgClass:
//       "bg-[url(https://c.animaapp.com/mjcwyny8rJ49Jb/img/02-1.png)] bg-cover bg-center",
//     height: "h-[492px]",
//     url: "https://www.iqpaths.com/contact-us",
//   },
//   {
//     id: 2,
//     title: "Resume Builder Tool",
//     description:
//       "Smart tools that help users prepare, refine, and evaluate career readiness.",
//     bullets: [
//       "Resume builder platform",
//       "ATS score analysis and optimization",
//       "Career-focused guidance tools",
//     ],
//     bgClass: "bg-[#030303]",
//     bgImage: "https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-9.png",
//     height: "h-[291px]",
//     url: "https://resume.iqpaths.com/",
//   },
//   {
//     id: 3,
//     title: "Internship Programs",
//     description:
//       "Hands-on opportunities that bridge learning and real-world experience.",
//     bullets: [
//       "Skill-based internships",
//       "Project-driven exposure",
//       "Industry-relevant mentorship",
//     ],
//     bgClass:
//       "bg-[url(https://c.animaapp.com/mjcwyny8rJ49Jb/img/02-1-1.png)] bg-cover bg-center",
//     height: "h-[291px]",
//     url: "https://www.iqpaths.com/Internships",
//   },
//   {
//     id: 4,
//     title: "EdTech & Learning Platforms",
//     description:
//       "Flexible learning experiences designed to build in-demand skills through structured, practical education.",
//     bullets: [
//       "Self-paced courses",
//       "Live instructor-led classes",
//       "Industry-aligned curriculum",
//     ],
//     bgClass:
//       "bg-[linear-gradient(160deg,rgba(38,88,146,1)_0%,rgba(32,74,123,1)_55%,rgba(17,50,89,1)_100%)]",
//     height: "h-[492px]",
//     url: "http://localhost:5173/learning-platform",
//   },
// ];

// const ServicesSection = () => {
//   const navigate = useNavigate();
//   const sectionRef = useRef(null);
//   const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

//   const handleExploreClick = (card) => {
//     if (card.id === 4) {
//       navigate("/");
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } else {
//       window.open(card.url, "_blank", "noopener,noreferrer");
//     }
//   };

//   const cardVariants = {
//     hidden: {
//       opacity: 0,
//       scale: 0.8,
//     },
//     visible: (index) => ({
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.7,
//         delay: index * 0.15,
//         ease: "easeOut",
//       },
//     }),
//   };

//   return (
//   //   <section
//   //     ref={sectionRef}
//   //     className="
//   //   relative h-[2250px] md:h-[1250px]
//   // bg-[#003e90]
//   //   pt-10 md:pt-20
//   //   pb-40 md:pb-0
//   //   px-4 md:px-8 lg:px-16
//   // "
//   //   >
//   <section
//   ref={sectionRef}
//   className="
//     relative h-[2250px] md:h-[1250px]
//     bg-[linear-gradient(180deg,#ffffff_0%,#eef1f6_100%)]
//     pt-10 md:pt-20
//     pb-40 md:pb-0
//     px-4 md:px-8 lg:px-16
//   "
// >

//       <div className="max-w-[1072px] mx-auto md:pt-[10px] pb-4">
//         {/* HEADER */}
//         <div className="max-w-[1500px] mx-auto px-6 flex flex-col items-center text-center  text-white mb-20">
//           {/* NEW SUBTITLE (was heading) */}
//           <p className="mt-4 text-xl font-semibold uppercase tracking-wider text-white/90">
//             <span className="relative inline-block after:content-[''] after:block after:mx-auto after:mt-1 after:h-[2px] after:w-16 after:bg-white/80">
//               Our Services
//             </span>
//           </p>
//           {/* NEW MAIN HEADING (was subtitle) */}
//           <h2 className="md:text-4xl text-3xl w-[385px] md:w-[700px] font-bold tracking-tight text-white mt-4 mr-5 text-center">
//             Technology and Learning Solutions
//             <br />
//             Designed for Real Growth
//           </h2>

//           {/* Description */}
//           <p className="mt-2 max-w-[1072px] text-white/85 text-sm sm:text-base leading-relaxed">
//             IQPaths offers a focused set of services that support businesses and
//             individuals through software innovation, skill development, and
//             career readiness.
//           </p>
//         </div>

//         {/* CARDS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {serviceCards.map((card, index) => (
//             <motion.div
//               key={card.id}
//               custom={index}
//               variants={cardVariants}
//               initial="hidden"
//               animate={isInView ? "visible" : "hidden"}
//             >
//               <Card
//                 className={`${
//                   card.height
//                 } rounded-[25px] border-0 bg-transparent group relative perspective-[1200px]

//                 ${card.id === 4 ? "md:-translate-y-24 lg:-translate-y-40 md:-mt-48" : ""}`}
//               >
//                 <div className="relative h-full w-full transition-transform duration-700  transform-style-preserve-3d group-hover:rotate-y-180">
//                   {/* FRONT */}
//                   <div
//                     className={`absolute inset-0 backface-hidden rounded-[25px] overflow-hidden  ${card.bgClass}`}
//                   >
//                     {/* IMAGE FOR 2nd CARD */}
//                     {card.id === 2 && (
//                       <img
//                         src={card.bgImage}
//                         alt="Resume Builder"
//                         className="absolute inset-0 w-full h-full object-cover"
//                       />
//                     )}

//                     {/* IMAGE FOR 4th CARD */}
//                     {card.id === 4 && (
//                       <>
//                         {/* 📱 Mobile Image */}
//                         <img
//                           src="/src/assets/LandingPage/7c120a70dad26c4dbeb509f0e7e64f39abf9ed2c.png"
//                           alt="EdTech Platform Mobile"
//                           className="
//         absolute
//         -left-44
//         w-[450px]
//         h-[790px]
//         -mt-24
//         object-cover
//         object-center
//         block lg:hidden
//       "
//                         />

//                         {/* 🖥️ Desktop Image */}
//                         <img
//                           src="/src/assets/LandingPage/7c120a70dad26c4dbeb509f0e7e64f39abf9ed2c (1).png"
//                           alt="EdTech Platform Desktop"
//                           className="
//         absolute
//         inset-0
//         w-full
//         h-full
//         object-cover
//         object-center
//         hidden lg:block
//       "
//                         />
//                       </>
//                     )}

//                     {/* heading on image */}
//                     <div className="
//   absolute bottom-0 left-0 w-full
//   px-6 py-5
//   bg-gradient-to-t
//   from-black/80 via-black/50 to-transparent
//   backdrop-blur-[2px]
// ">
//   <h3
//     className="
//       text-white
//       text-lg md:text-xl
//       font-semibold
//       tracking-wide
//       drop-shadow-md md:-mb-2
//     "
//   >
//     {card.title}
//   </h3>
// </div>

//                     {/* IMAGES ONLY FOR 1st CARD */}
//                     {card.id === 1 && (
//                       <>
//                         <div
//                           style={{ transform: "rotate(-15deg)" }}
//                           className="
//     flex flex-col w-[100px] items-start gap-2.5 px-2.5 py-3.5
//     absolute top-[77px] left-[166px]
//     bg-white rounded-[14px]
//   "
//                         >
//                           <img
//                             style={{ transform: "rotate(12deg)" }}
//                             className="w-full h-[88px]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-2.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(-25deg)" }}
//                           className="absolute top-[280px] left-[45px] bg-white p-3 rounded-[14px] rotate-[-7.57deg]"
//                         >
//                           <img
//                             className="w-[85px] h-[109px] rotate-[7.57deg]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-3.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(35deg)" }}
//                           className="absolute top-[270px] left-[192px] bg-white p-3 rounded-[14px] rotate-[10.84deg]"
//                         >
//                           <img
//                             className="w-[75px] h-[75px] rotate-[-10.84deg]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-4.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(-15deg)" }}
//                           className="absolute top-[305px] hidden md:block left-[314px] bg-white px-4 py-2 rounded-[14px] rotate-[-8.74deg]"
//                         >
//                           <img
//                             className="w-[150px] h-[79px] rotate-[6.74deg]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-5.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(-15deg)" }}
//                           className="absolute top-[175px] left-[288px] bg-white p-3 rounded-[10px] rotate-[26.53deg]"
//                         >
//                           <img
//                             className="md:w-[74px] md:h-[75px] rotate-[-26.53deg] w-[44px] md:mr-0 -mr-3"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-6.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(25deg)" }}
//                           className="hidden md:block absolute top-16 left-[284px] bg-white p-3 rounded-[12px] rotate-[-3.57deg]"
//                         >
//                           <img
//                             className="w-[158px] h-[37px] rotate-[3.57deg]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-7.png"
//                             alt=""
//                           />
//                         </div>

//                         <div
//                           style={{ transform: "rotate(-15deg)" }}
//                           className="absolute top-40 left-[30px] bg-white p-3 rounded-[11px] rotate-[6.45deg]"
//                         >
//                           <img
//                             className="w-[89px] h-[74px] rotate-[-5.55deg]"
//                             src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/image-8.png"
//                             alt=""
//                           />
//                         </div>
//                       </>
//                     )}

//                     {card.id === 4 && (
//                       <>
//                         <img
//                           className="absolute top-[293px] lg:left-[442px] left-[275px] w-[57px] h-[57px] lg:w-[77px] lg:h-[77px]"
//                           alt="Icon"
//                           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-39256.svg"
//                         />

//                         <img
//                           className="absolute top-[242px] left-[230px] lg:left-[360px] w-[57px] h-[57px] lg:w-[79px] lg:h-[79px]"
//                           alt="Icon"
//                           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-39257.svg"
//                         />

//                         <img
//                           className="absolute top-[170px] lg:top-[181px] left-[220px] lg:left-[442px] lg:w-[76px] lg:h-[76px] w-[57px] h-[57px]"
//                           alt="Icon"
//                           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-39258.svg"
//                         />

//                         <img
//                           className="absolute top-[128px] left-[275px] lg:left-[346px] lg:w-[85px] w-[57px] h-[57px] lg:h-[85px]"
//                           alt="Icon"
//                           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-39259.svg"
//                         />

//                         <img
//                           className="absolute top-[200px] lg:top-[87px] left-[295px] lg:left-[426px] lg:w-[87px] lg:h-[87px] w-[57px] h-[57px]"
//                           alt="Icon"
//                           src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-39260.svg"
//                         />

//                         <div className="inline-flex items-center justify-center gap-2.5 pl-[15px] pr-3 py-2.5 absolute top-[40px] lg:top-[19px] left-[172px] lg:left-[257px] bg-white rounded-[10px_0px_0px_10px]">
//                           <div className="relative  lg:w-fit mt-[-2.00px] [font-family:'DM_Sans',Helvetica] font-medium text-[#113259] text-xl lg:text-3xl text-justify tracking-[0] leading-[normal]">
//                             Services Offered
//                           </div>
//                         </div>
//                       </>
//                     )}
//                   </div>

//                   {/* BACK */}
//                   <div
//                     className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[25px] overflow-hidden ${card.bgClass}`}
//                   >
//                     {/* FADED IMAGE FOR 2nd CARD */}
//                     {card.id === 2 && (
//                       <img
//                         src={card.bgImage}
//                         alt="Resume Builder"
//                         className="absolute inset-0 w-full h-full object-cover opacity-30"
//                       />
//                     )}

//                     {/* FADED IMAGE FOR 4th CARD */}
//                     {card.id === 4 && (
//                       <img
//                         src="/src/assets/LandingPage/7c120a70dad26c4dbeb509f0e7e64f39abf9ed2c (1).png"
//                         alt="EdTech Platform"
//                         className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
//                       />
//                     )}

//                     {/* overlay for readability */}
//                     <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

//                     {/* CONTENT */}
//                     <CardContent className="relative z-10 flex flex-col items-center justify-center h-full px-4 py-4 md:px-6 md:py-6">
//                       {/* Wrapper for all content */}
//                       <div className="flex flex-col items-center text-center max-w-[90%] md:max-w-[70%] space-y-2">
//                         {/* Description with smaller font */}
//                         <p className="text-white text-sm md:text-base font-semibold leading-relaxed">
//                           {card.description}
//                         </p>

//                         {/* Bullets with smaller font */}
//                         <ul className="list-disc pl-6 space-y-0 text-white text-sm md:text-base font-medium leading-relaxed">
//                           {card.bullets.map((bullet, idx) => (
//                             <li key={idx}>{bullet}</li>
//                           ))}
//                         </ul>

//                         {/* Explore Button */}
//                         <div className="mt-4 flex justify-center">
//                           <button
//                             onClick={() => handleExploreClick(card)}
//                             className="
//       relative
//       px-10 py-3 md:px-12 md:py-4
//       font-bold text-white text-base md:text-lg
//       rounded-full overflow-hidden
//       cursor-pointer

//       bg-blue-600
//       shadow-lg
//       transition-all duration-300 ease-out
//       transform hover:scale-110 hover:shadow-blue-500/50
//       focus:outline-none focus:ring-4 focus:ring-blue-300
//       group
//     "
//                           >
//                             {/* Animated blue gradient background */}
//                             <span
//                               className="
//         absolute inset-0
//         bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500
//         opacity-100
//         group-hover:scale-105
//         transition-transform duration-500
//         rounded-full
//       "
//                             />

//                             {/* Hover glow */}
//                             <span
//                               className="
//         absolute inset-0
//         rounded-full
//         bg-blue-400
//         opacity-0 group-hover:opacity-30
//         transition-opacity duration-300
//       "
//                             />

//                             {/* Button text + icon */}
//                             <span className="relative z-10 flex items-center gap-2">
//                               Explore
//                               <svg
//                                 className="
//           w-5 h-5 md:w-6 md:h-6
//           text-white
//           transition-transform duration-300
//           group-hover:translate-x-1
//         "
//                                 fill="none"
//                                 stroke="currentColor"
//                                 strokeWidth="2"
//                                 viewBox="0 0 24 24"
//                               >
//                                 <path
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   d="M5 12h14M12 5l7 7-7 7"
//                                 />
//                               </svg>
//                             </span>
//                           </button>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </div>
//                 </div>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

// // 2

// import React, { useRef, useState } from "react";

// const Card = ({ children, className = "", ...props }) => (
//   <div className={`${className}`} {...props}>
//     {children}
//   </div>
// );

// const serviceCards = [
//   {
//     id: 1,
//     title: "Custom Software Development",
//     description: "Designing and building scalable, secure, and efficient software solutions tailored to business needs.",
//     bullets: [
//       "Web and application development",
//       "Enterprise-grade solutions",
//       "Performance-driven, modern tech stacks",
//     ],
//     color: "from-purple-600 to-purple-800",
//     image: "/src/assets/LandingPage/71c5185c0769f2eb1d96087139da476df3c739aa.png",
//     url: "http://localhost:5173/contact",
//   },
//   {
//     id: 2,
//     title: "Resume Builder Tool",
//     description: "Smart tools that help users prepare, refine, and evaluate career readiness.",
//     bullets: [
//       "Resume builder platform",
//       "ATS score analysis and optimization",
//       "Career-focused guidance tools",
//     ],
//     color: "from-blue-600 to-blue-800",
//     image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
//     url: "https://resume.iqpaths.com/",
//   },
//   {
//     id: 3,
//     title: "Internship Programs",
//     description: "Hands-on opportunities that bridge learning and real-world experience.",
//     bullets: [
//       "Skill-based internships",
//       "Project-driven exposure",
//       "Industry-relevant mentorship",
//     ],
//     color: "from-pink-600 to-pink-800",
//     image: "/src/assets/LandingPage/30f2b08ca64577450e7a6f9409b7b5e511fc210d.png",
//     url: "https://www.iqpaths.com/Internships",
//   },
//   {
//     id: 4,
//     title: "EdTech & Learning Platforms",
//     description: "Flexible learning experiences designed to build in-demand skills through structured, practical education.",
//     bullets: [
//       "Self-paced courses",
//       "Live instructor-led classes",
//       "Industry-aligned curriculum",
//     ],
//     color: "from-indigo-600 to-indigo-800",
//     image: "/src/assets/LandingPage/5ca2aa36edf058d26a415e6062fa45dd888ac5e7.png",
//     url: "http://localhost:5173/learning-platform",
//   },
// ];

// const ServicesSection = () => {
//   const sectionRef = useRef(null);
//   const [visibleCards, setVisibleCards] = useState([]);

//   React.useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = parseInt(entry.target.dataset.index);
//             setVisibleCards((prev) => [...new Set([...prev, index])]);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const cards = document.querySelectorAll('.service-card');
//     cards.forEach((card) => observer.observe(card));

//     return () => observer.disconnect();
//   }, []);

//   const handleExplore = (card) => {
//     if (card.id === 4) {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } else {
//       window.open(card.url, "_blank", "noopener,noreferrer");
//     }
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className="relative min-h-screen bg-white py-24 px-4 md:px-8 lg:px-16"
//     >
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-20">
//           <div className="max-w-4xl">
//             <p className="text-purple-600 text-sm font-semibold uppercase tracking-wider mb-4">
//               Our Services
//             </p>
//             <h2 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight">
//               Technology and Learning Solutions
//             </h2>
//             <div className="w-20 h-1 bg-purple-600 mb-8"></div>
//             <p className="text-xl text-gray-600 leading-relaxed">
//               IQPaths offers a focused set of services that support businesses and individuals through software innovation, skill development, and career readiness.
//             </p>
//           </div>
//         </div>

//         {/* Services Grid with Flip Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {serviceCards.map((card, index) => (
//             <div
//               key={card.id}
//               data-index={index}
//               className={`service-card transition-all duration-700 ${
//                 visibleCards.includes(index)
//                   ? 'opacity-100 translate-y-0'
//                   : 'opacity-0 translate-y-12'
//               }`}
//               style={{ transitionDelay: `${index * 150}ms` }}
//             >
//               <div className="flip-card-container h-[500px] perspective-1000">
//                 <div className="flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-preserve-3d group hover:rotate-y-180">

//                   {/* Front of Card - Image */}
//                   <div className="flip-card-face flip-card-front absolute w-full h-full backface-hidden">
//                     <Card className="relative h-full w-full overflow-hidden rounded-xl shadow-lg">
//                       {/* Background Image */}
//                       <img
//                         src={card.image}
//                         alt={card.title}
//                         className="absolute inset-0 w-full h-full object-cover"
//                       />

//                     {/* Bottom Overlay */}
// <div className="absolute inset-x-0 bottom-0 z-10">
//   {/* Gradient for readability */}
//   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

//   {/* Content */}
//   <div className="relative p-6 md:p-8">
//     <h3
//       className="text-white font-extrabold text-2xl md:text-3xl leading-tight mb-3"
//       style={{
//         textShadow: "0 4px 16px rgba(0,0,0,0.7)",
//       }}
//     >
//       {card.title}
//     </h3>

//     <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
//       <span className="text-sm text-white/90 font-medium tracking-wide">
//         Hover to explore
//       </span>
//       <svg
//         className="w-4 h-4 text-white/90"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9 5l7 7-7 7"
//         />
//       </svg>
//     </div>
//   </div>
// </div>

//                       {/* </div> */}
//                     </Card>
//                   </div>

//                   {/* Back of Card - Content */}
//                   {/* Back of Card - Content */}
// <div className="flip-card-face flip-card-back absolute w-full h-full backface-hidden rotate-y-180">
//   <Card className={`relative h-full w-full overflow-hidden rounded-xl shadow-2xl`}>

//     {/* Background Image with Blur */}
//     <img
//       src={card.image}
//       alt={card.title}
//       className="absolute inset-0 w-full h-full object-cover filter blur-sm brightness-75"
//     />

//     {/* Overlay to make text pop */}
//     <div className="absolute inset-0 bg-black/30"></div>

//     {/* Content */}
//     <div className="relative h-full flex flex-col justify-between p-8 text-white">

//       <div className="flex-grow">
//         <h3 className="text-3xl font-light mb-4 leading-tight">
//           {card.title}
//         </h3>

//         <p className="text-white/90 text-base leading-relaxed mb-6">
//           {card.description}
//         </p>

//         {/* Bullets */}
//         <ul className="space-y-3 mb-8">
//           {card.bullets.map((bullet, idx) => (
//             <li key={idx} className="flex items-start gap-3">
//               <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               <span className="text-sm text-white/90">{bullet}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Explore Button */}
//    {/* Explore Button */}
// <button
//   onClick={() => handleExplore(card)}
//   className="
//     absolute bottom-6 right-6
//     py-2.5 px-6
//     rounded-lg mb-16
//     bg-gradient-to-r from-purple-600 to-indigo-600
//     text-white font-semibold text-sm md:text-base
//     shadow-lg
//     transition-all duration-300 ease-out
//     hover:scale-105 hover:shadow-2xl
//     flex items-center justify-center gap-2
//     focus:outline-none focus:ring-2 focus:ring-purple-400/50
//   "
// >
//   <span className="tracking-wide">Explore Now</span>
//   <svg
//     className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M17 8l4 4m0 0l-4 4m4-4H3"
//     />
//   </svg>
// </button>

//     </div>
//   </Card>
// </div>

//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom CTA Section */}
//         <div className="mt-32 border-t border-gray-200 pt-16">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <h3 className="text-4xl font-light text-gray-900 mb-6">
//                 Let's create value together
//               </h3>
//               <p className="text-gray-600 text-lg leading-relaxed mb-8">
//                 Tell us what you need. We'll work with you to explore what's possible and create a solution that delivers results.
//               </p>
//               <button className="px-8 py-4 bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors duration-300 flex items-center gap-3 group">
//                 <span>Contact us</span>
//                 <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </button>
//             </div>
//             <div className="relative h-64 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg overflow-hidden">
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="text-white/20 text-9xl font-light">→</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .perspective-1000 {
//           perspective: 1000px;
//         }

//         .transform-style-preserve-3d {
//           transform-style: preserve-3d;
//         }

//         .backface-hidden {
//           backface-visibility: hidden;
//           -webkit-backface-visibility: hidden;
//         }

//         .rotate-y-180 {
//           transform: rotateY(180deg);
//         }

//         .flip-card-inner:hover {
//           transform: rotateY(180deg);
//         }

//         .flip-card-face {
//           backface-visibility: hidden;
//           -webkit-backface-visibility: hidden;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default ServicesSection;

//////3

import React, { useRef, useState, useEffect  } from "react";

const Card = ({ children, className = "", ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

const serviceCards = [
  {
    id: 1,
    title: "Custom Software Development",
    description:
      "Designing and building scalable, secure, and efficient software solutions tailored to business needs.",
    bullets: [
      "Web and application development",
      "Enterprise-grade solutions",
      "Performance-driven, modern tech stacks",
    ],
    color: "from-purple-600 to-purple-800",
    image:
      "/src/assets/LandingPage/71c5185c0769f2eb1d96087139da476df3c739aa.png",
    url: "http://localhost:5173/contact",
  },
  {
    id: 2,
    title: "Resume Builder Tool",
    description:
      "Smart tools that help users prepare, refine, and evaluate career readiness.",
    bullets: [
      "Resume builder platform",
      "ATS score analysis and optimization",
      "Career-focused guidance tools",
    ],
    color: "from-blue-600 to-blue-800",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
    url: "https://resume.iqpaths.com/",
  },
  {
    id: 3,
    title: "Internship Programs",
    description:
      "Hands-on opportunities that bridge learning and real-world experience.",
    bullets: [
      "Skill-based internships",
      "Project-driven exposure",
      "Industry-relevant mentorship",
    ],
    color: "from-pink-600 to-pink-800",
    image:
      "/src/assets/LandingPage/30f2b08ca64577450e7a6f9409b7b5e511fc210d.png",
    url: "https://www.iqpaths.com/Internships",
  },
  {
    id: 4,
    title: "EdTech & Learning Platforms",
    description:
      "Flexible learning experiences designed to build in-demand skills through structured, practical education.",
    bullets: [
      "Self-paced courses",
      "Live instructor-led classes",
      "Industry-aligned curriculum",
    ],
    color: "from-indigo-600 to-indigo-800",
    image:
      "/src/assets/LandingPage/5ca2aa36edf058d26a415e6062fa45dd888ac5e7.png",
    url: "http://localhost:5173/learning-platform",
  },
];

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll(".service-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const handleExplore = (card) => {
    if (card.id === 4) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.open(card.url, "_blank", "noopener,noreferrer");
    }
  };


  useEffect(() => {
  if (!visibleCards.length) return; // section jab pehli baar visible ho

  const elements = document.querySelectorAll(".swift-up-text");

  elements.forEach((elem) => {
    const words = elem.textContent.split(" ");
    elem.innerHTML = "";

    words.forEach((word, index) => {
      words[index] = `<span><i>${word}</i></span>`;
    });

    elem.innerHTML = words.join(" ");

    const children = elem.querySelectorAll("span > i");
    children.forEach((node, index) => {
      node.style.animationDelay = `${index * 0.15}s`;
    });
  });
}, [visibleCards]);

  return (
    //     <section
    //   ref={sectionRef}
    //   className="relative min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-white py-24 px-4 md:px-8 lg:px-16"
    // >

    //  <section
    //   ref={sectionRef}
    //   className="relative min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-white py-24 px-4 md:px-8 lg:px-16"
    // >

    //<section
    //  ref={sectionRef}
    // className="relative min-h-screen
    //bg-[#003e90]
    // py-24 px-4 md:px-8 lg:px-16"
    // >

    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-[#1E5BBF] to-[#3B82F6] 
  py-24 px-4 md:px-8 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="max-w-4xl">
           <p className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Our Services
            </p>

        <h2 className="text-4xl md:text-5xl font-semibold mb-4 leading-snug text-black swift-up-text">
  Technology and Learning{" "}
  <span className="text-white text-transparent">
    Solutions.
  </span>
</h2>


            {/* <h2 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight">
              Technology and Learning Solutions
            </h2> */}
            <div className="w-20 h-1 bg-white/70 mb-8"></div>
          <p className="text-xl text-white/80 leading-relaxed">
  IQPaths offers a focused set of services that support businesses and individuals through software innovation, skill development, and career readiness.
</p>

          </div>
        </div>

        {/* Services Grid with Flip Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCards.map((card, index) => (
            <div
              key={card.id}
              data-index={index}
              className={`
    service-card
    flex-shrink-0
    w-[300px] sm:w-[320px] lg:w-[310px]
    h-[420px] sm:h-[440px] lg:h-[460px]
    transition-all duration-700
    ${
      visibleCards.includes(index)
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-12"
    }
  `}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="flip-card-container h-[500px] perspective-1000">
                <div className="flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-preserve-3d group hover:rotate-y-180">
                  {/* Front of Card - Image */}
                  <div className="flip-card-face flip-card-front absolute w-full h-full backface-hidden">
                    <Card className="relative h-full w-full overflow-hidden rounded-xl shadow-lg">
                      {/* Background Image */}
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      {/* Bottom Overlay */}
                      <div className="absolute inset-x-0 bottom-0 z-10">
                        {/* Gradient for readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                        {/* Content */}
                        <div className="relative p-6 md:p-8">
                          <h3
                            className="text-white font-extrabold text-2xl md:text-3xl leading-tight mb-3"
                            style={{
                              textShadow: "0 4px 16px rgba(0,0,0,0.7)",
                            }}
                          >
                            {card.title}
                          </h3>

                          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                            <span className="text-sm text-white/90 font-medium tracking-wide">
                              Hover to explore
                            </span>
                            <svg
                              className="w-4 h-4 text-white/90"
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
                          </div>
                        </div>
                      </div>

                      {/* </div> */}
                    </Card>
                  </div>

                  {/* Back of Card - Content */}
                  <div className="flip-card-face flip-card-back absolute w-full h-full backface-hidden rotate-y-180">
                    <Card
                      className={`relative h-full w-full overflow-hidden rounded-xl shadow-2xl`}
                    >
                      {/* Background Image with Blur */}
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover filter blur-sm brightness-75"
                      />

                      {/* Overlay to make text pop */}
                      <div className="absolute inset-0 bg-black/30"></div>

                      {/* Content */}
                      <div className="relative h-full flex flex-col justify-between p-4 text-white">
                        <div className="flex-grow">
                          <h3 className="text-3xl font-light mb-4 leading-tight">
                            {card.title}
                          </h3>

                          <p className="text-white/90 text-base leading-relaxed mb-6">
                            {card.description}
                          </p>

                          {/* Bullets */}
                          <ul className="space-y-3 mb-8">
                            {card.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <svg
                                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                <span className="text-sm text-white/90">
                                  {bullet}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Explore Button */}
                        {/* Explore Button */}
                        <button
                          onClick={() => handleExplore(card)}
                          className="
    absolute bottom-6 right-6
    py-2.5 px-6
    rounded-lg mb-16
    bg-gradient-to-r from-purple-600 to-indigo-600
    text-white font-semibold text-sm md:text-base
    shadow-lg
    transition-all duration-300 ease-out
    hover:scale-105 hover:shadow-2xl
    flex items-center justify-center gap-2
    focus:outline-none focus:ring-2 focus:ring-purple-400/50
  "
                        >
                          <span className="tracking-wide">Explore Now</span>
                          <svg
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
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
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
