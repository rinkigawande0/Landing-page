// import { Button } from "../../ui/LandingHomeUI/button";
// import { Card, CardContent } from "../../ui/LandingHomeUI/card";
// import React, { useEffect, useRef, useState } from "react";
// import MentorPopup from "../../Mentors/MentorPopup";

// const teamMembers = [
//   {
//     name: "Prof. Sanket Gupta",
//     title: "",
//     image: "/src/assets/Mentors/mentor1.jpg",
//     description: "Prof Sanket Gupta, a seasoned expert with vast experience in Deep Learning, Machine Learning, Python, and RPA, shapes minds with unmatched proficiency and insightful guidance and having experience of 10+ years.",
//     linkedin: "https://www.linkedin.com/in/sanket-gupta",
//   },
//   {
//     name: "Pratibha Agrawal",
//     title: "",
//     image: "/src/assets/Mentors/mentor3.jpeg",
//     description: "Pratibha Agrawal, a seasoned Strategy Consultant at PwC, blends deep expertise in business development, market analysis, and innovation, delivering impactful, transformative solutions across industries",
//     linkedin: "https://www.linkedin.com/in/pratibha-agrawal",
//   },
//   {
//     name: "Nishatha Goud",
//     title: "",
//     image: "/src/assets/Mentors/mentor4.jpg",
//     description: "Senior Business Analyst with 9+ years of experience at Capgemini, Accenture, and TCS, specializing in requirement analysis, solution design, and stakeholder communication. Currently driving business transformation in the UK.",
//     linkedin: "https://www.linkedin.com/in/nishatha-goud",
//   },
//   {
//     name: "Dr. Abhinav Pathak",
//     title: "",
//     image: "/src/assets/Mentors/mentor5.jpg",
//     description: "Dr. Abhinav Pathak, an esteemed expert in Machine Learning, Deep Learning, and NLP, combines extensive experience and passion to craft transformative, scalable AI-driven solutions.",
//     linkedin: "https://www.linkedin.com/in/abhinav-pathak",
//   },
//   {
//     name: "Ajitabh Mahalkari",
//     title: "",
//     image: "/src/assets/Mentors/mentor6.jpeg",
//     description: "Ajitabh Mahalkari, an expert in Python, AI/ML, and Agentic AI, integrates deep L&D experience with 2× AWS Instructor certifications to shape transformative, real-world AI capabilities.",
//     linkedin: "https://www.linkedin.com/in/ajitabh-mahalkari",
//   },
// ];

// const TeamSection = () => {
//   const getCardsPerPage = () => {
//     if (window.innerWidth < 640) return 1;
//     if (window.innerWidth < 1024) return 2;
//     return 4;
//   };

//   const [cardsPerPage, setCardsPerPage] = useState(() => getCardsPerPage());
//   const [currentPage, setCurrentPage] = useState(0);
//   const [selectedMentor, setSelectedMentor] = useState(null); // NEW: popup state
//   const containerRef = useRef(null);
//   const totalPages = Math.ceil(teamMembers.length / cardsPerPage);

//   useEffect(() => {
//     const handleResize = () => {
//       setCardsPerPage(getCardsPerPage());
//       setCurrentPage(0);
//       scrollToPage(0);
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const scrollToPage = (page) => {
//     if (!containerRef.current) return;
//     const card = containerRef.current.children[0];
//     if (!card) return;
//     const cardWidth = card.offsetWidth;
//     const gap = 24;
//     containerRef.current.scrollTo({
//       left: page * (cardWidth + gap) * cardsPerPage,
//       behavior: "smooth",
//     });
//   };

//   const handlePrev = () => {
//     const newPage = Math.max(currentPage - 1, 0);
//     setCurrentPage(newPage);
//     scrollToPage(newPage);
//   };

//   const handleNext = () => {
//     const newPage = Math.min(currentPage + 1, totalPages - 1);
//     setCurrentPage(newPage);
//     scrollToPage(newPage);
//   };

//   return (
//     // <section
//     //   className="
//     //   relative w-full py-10 overflow-hidden
//     //   bg-[linear-gradient(180deg,rgba(112,174,255,1)_0%,rgba(229,240,255,1)_100%)]
//     // "
//     // >
//     <section
//   className="
//     relative w-full py-10 overflow-hidden
//     bg-[linear-gradient(180deg,#f6f8fb_0%,#ffffff_100%)]
//   "
// >

//       <div className="container mx-auto px-4 max-w-[1200px]">
//         <div className="grid grid-cols-1 lg:grid-cols-[368px_1fr] gap-6">
//           {/* Main Card */}
//           <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] h-[px] rounded-[25px] overflow-hidden border-2 border-white bg-[linear-gradient(0deg,rgba(0,55,129,0.42)_0%,rgba(0,55,129,0.42)_100%),url(https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-157.png)] bg-cover bg-center">
//             <CardContent className="flex flex-col items-center justify-center h-full p-6">
//               <h2 className="font-bold ml-2 text-white text-4xl text-center mb-7">
//                 The People Behind IQPaths
//               </h2>
//               <p className="font-medium text-white text-base mb-1">
//                 Grow With IQPaths
//               </p>
//               <Button className="h-auto mt-1 px-5 py-2.5 bg-white text-[#01377e] hover:bg-white/90 rounded-md shadow-md font-medium text-base">
//                 Join Our Team
//               </Button>
//             </CardContent>
//           </Card>

//           {/* Scrollable Cards */}
//           <div className="w-full lg:w-[980px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] relative bg-white rounded-[25px] overflow-hidden p-6 flex flex-col">
//             <div
//               ref={containerRef}
//               className="flex gap-6 justify-start overflow-x-hidden scroll-smooth no-scrollbar"
//             >
//               {teamMembers.map((member, index) => (
//                 <Card
//                   key={index}
//                   className="
//                     flex-shrink-0
//                     w-[85vw]
//                     sm:w-[260px]
//                     lg:w-[220px]
//                     h-[320px]
//                     bg-[#ebf3ff]
//                     rounded-[15px]
//                     cursor-pointer
//                   "
//                   onClick={() => setSelectedMentor(member)} // OPEN POPUP
//                 >
//                   <CardContent className="p-0 h-full relative flex flex-col justify-end">
//                     <img
//                       className="w-full h-[260px] object-cover rounded-t-[15px]"
//                       alt={member.name}
//                       src={member.image}
//                     />
//                     <div className="w-full h-[60px] bg-[#01377e] flex flex-col justify-center items-center rounded-b-[15px]">
//                       <div className="text-white font-semibold text-xs leading-tight">
//                         {member.name}
//                       </div>
//                       <div className="text-white text-[10px] leading-tight opacity-90">
//                         {member.title}
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>

//             {/* Pagination Buttons */}
//             <div className="flex gap-3 cursor-pointer mt-6">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={handlePrev}
//                 disabled={currentPage === 0}
//                 className="w-[33px] h-8 p-0 hover:bg-gray-100 cursor-pointer transition-colors"
//               >
//                 <img
//                   className="w-full h-full"
//                   alt="Previous"
//                   src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/back-1.svg"
//                 />
//               </Button>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={handleNext}
//                 disabled={currentPage === totalPages - 1}
//                 className="w-[33px] h-8 p-0 hover:bg-gray-100 transition-colors"
//               >
//                 <img
//                   className="w-full h-full"
//                   alt="Next"
//                   src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/back-2.svg"
//                 />
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mentor Popup */}
//       {selectedMentor && (
//         <MentorPopup
//           image={selectedMentor.image}
//           details={selectedMentor}
//           onClose={() => setSelectedMentor(null)}
//         />
//       )}
//     </section>
//   );
// };

// export default TeamSection;
