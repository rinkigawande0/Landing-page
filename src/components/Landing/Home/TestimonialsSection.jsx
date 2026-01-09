// import React, { useRef } from "react";
// import { Avatar, AvatarFallback } from "../../ui/LandingHomeUI/avatar";
// // import { Badge } from "../../ui/LandingHomeUI/badge";
// import { Button } from "../../ui/LandingHomeUI/button";
// import { Card, CardContent } from "../../ui/LandingHomeUI/card";

// const testimonials = [
//   {
//     rating: 4,
//     ratingImage: "https://c.animaapp.com/mjcwyny8rJ49Jb/img/rating.svg",
//     text: "IQPaths made my internship search significantly easier. Their platform provides clear, straightforward, and highly practical content for anyone looking to kickstart a tech career. The resources are well-structured, the guidance is realistic, and I was able to find opportunities that matched my skills and interests.",
//     name: "Aakrati Jain",
//     role: "Student NMIMS",
//     initials: "AK",
//   },
//   {
//     rating: 4,
//     ratingImage: "https://c.animaapp.com/mjcwyny8rJ49Jb/img/rating-1.svg",
//     text: "IQPaths provided me with valuable insights and clear guidance for landing my first internship. Their advice was practical, easy to follow, and tailored to real-world opportunities. Thanks to their resources and tips, I felt confident navigating the internship search and was able to secure a position that aligned perfectly with my skills and career goals.",
//     name: "Vaishnavi",
//     role: "AI/ML Developer",
//     initials: "VN",
//   },
//   {
//     rating: 4,
//     ratingImage: "https://c.animaapp.com/mjcwyny8rJ49Jb/img/rating-3.svg",
//     text: "Thanks to IQPaths, I now feel much more confident in my technical skills. Their resources are practical, easy to understand, and incredibly helpful for anyone looking to strengthen their knowledge and prepare for real-world opportunities. The step-by-step guidance, insightful tips, and curated learning materials made my internship preparation smooth and effective.",
//     name: "Jayesh Tapadiya",
//     role: "Student at Medicaps University",
//     initials: "JT",
//   },
//   {
//     rating: 4,
//     ratingImage: "https://c.animaapp.com/mjcwyny8rJ49Jb/img/rating-2.svg",
//     text: "The team took the time to understand my requirements and delivered a clean, professional website that looks great and works smoothly. Communication was clear throughout the process, deadlines were met, and the overall experience was very supportive. The site is now easy to navigate and has received positive feedback.",
//     name: "Rohan Malhotra",
//     role: "Student at Medicaps University",
//     initials: "RM",
//   },
// ];

// const TestimonialsSection = () => {
//   const scrollRef = useRef(null);

//   const scrollLeft = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
//     }
//   };

//   const scrollRight = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
//     }
//   };

//   return (
//   //  <section className="relative w-full py-10 px-4 md:px-8 lg:px-[184px] bg-[linear-gradient(180deg,rgba(229,240,255,1)_0%,rgba(255,255,255,1)_100%)]">
//  <section className="relative w-full py-10 px-4 md:px-8 lg:px-[184px]
// bg-[linear-gradient(180deg,#ffffff_0%,#fafafa_100%)]">

//       {/* <img
//         className="absolute top-[42px] left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-[60px]"
//         alt="Frame"
//         src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/frame-143.svg"
//       /> */}

//       <div className="max-w-[1072px] mx-auto pt-[10px] md:ml-3">
//         <div className="max-w-[1500px] mx-auto px-6 flex flex-col items-center text-center text-white mb-20">
//           {/* NEW SUBTITLE (was heading) */}
//           <p className="mt-4 text-xl font-semibold uppercase tracking-wider text-white/90">
//   <span
//     className="
//       relative inline-block
//       text-[#2450c2]
//       after:content-['']
//       after:block
//       after:mx-auto
//       after:mt-1
//       after:h-[2px]
//       after:w-16
//       after:bg-[#2450c2]
//       rounded-full
//     "
//   >
//     Testimonials
//   </span>
// </p>


//           {/* NEW MAIN HEADING (was subtitle) */}
//           <h2 className="md:text-4xl text-3xl font-bold tracking-tight -mb-1 text-[#1443ba] -mt-2 text-center md:w-auto w-[400px] mr-5">
//             Trusted by Learners and Professionals
//           </h2>

//           {/* Description */}
//           <p className="max-w-[1072px] text-[#2450c2] text-sm sm:text-base leading-relaxed">
//             Hear from individuals who have experienced IQPaths through learning
//             programs, tools, and hands-on opportunities.
//           </p>
//         </div>

//         <div className="relative">
//           {/* Scrollable container */}
//           <div
//             ref={scrollRef}
//             className="flex items-center gap-6 overflow-x-auto scrollbar-hide"
//             style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//           >
//             {testimonials.map((testimonial, index) => (
//               <Card
//                 key={index}
//                 className="flex-shrink-0 w-[330px] h-[353px]  bg-white rounded-[16px_16px_36px_36px] border-2 border-[#1c55e080] overflow-hidden"
//               >
//                 <CardContent className="relative p-0 h-full">
//                   <div className="flex flex-col gap-[13.13px] p-[26px] pb-[223px]">
//                     <div className="flex items-center gap-[13.13px]">
//                       <img
//                         className="flex-shrink-0"
//                         alt="Rating"
//                         src={testimonial.ratingImage}
//                       />
//                       <span className="[font-family:'Inter',Helvetica] font-semibold text-black text-[14.8px] leading-[19.7px]">
//                         {testimonial.rating}/5
//                       </span>
//                     </div>
//                     <p className="[font-family:'DM_Sans',Helvetica] font-normal text-[#1e1e1e] text-[14.8px] leading-[19.7px]">
//                       {testimonial.text}
//                     </p>
//                   </div>
//                   <img
//                     className="absolute -bottom-16 left-0 w-full h-[179px]"
//                     alt="Vector"
//                     src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/vector.svg"
//                   />
//                   <div className="absolute bottom-[15px] left-[20px] flex items-center gap-[13.13px]">
//                     <Avatar className="w-[39.38px] h-[39.38px] bg-white">
//                       <AvatarFallback className="bg-white text-[#1c55e0] [font-family:'Inter',Helvetica] font-semibold text-[14.8px]">
//                         {testimonial.initials}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div className="flex flex-col">
//                       <span className="[font-family:'Inter',Helvetica] font-bold text-white text-[14.8px] leading-[19.7px]">
//                         {testimonial.name}
//                       </span>
//                       <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff99] text-[14.8px] leading-[19.7px]">
//                         {testimonial.role}
//                       </span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           {/* Navigation buttons */}
//           <div className="absolute -top-[40px] md:-top-[40px]  right-0 flex items-center gap-[14px]">
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={scrollLeft}
//               className="w-[33px] h-8 p-0 hover:bg-transparent cursor-pointer"
//             >
//               <img
//                 className="w-full h-full"
//                 alt="Previous"
//                 src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/back-1.svg"
//               />
//             </Button>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={scrollRight}
//               className="w-[33px] cursor-pointer h-8 p-0 hover:bg-transparent"
//             >
//               <img
//                 className="w-full h-full"
//                 alt="Next"
//                 src="https://c.animaapp.com/mjcwyny8rJ49Jb/img/back-2.svg"
//               />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;


import React, { useRef } from "react";
import { Avatar, AvatarFallback } from "../../ui/LandingHomeUI/avatar";
import { Button } from "../../ui/LandingHomeUI/button";
import { Card, CardContent } from "../../ui/LandingHomeUI/card";

const testimonials = [
  {
    rating: 5,
    text: "Working with this team was an absolute pleasure. They delivered our custom software solution on time and exceeded our expectations. The application is robust, scalable, and perfectly aligned with our business needs. Their technical expertise and communication throughout the project were outstanding.",
    name: "Rajesh Kumar",
    role: "CTO, TechVision Solutions",
    initials: "RK",
  },
  {
    rating: 4,
    text: "The mobile app they developed for us has transformed how we engage with our customers. The user interface is intuitive, the performance is excellent, and the backend integration was seamless. They took time to understand our requirements and delivered a product that has significantly improved our customer satisfaction.",
    name: "Priya Sharma",
    role: "Product Manager, RetailHub",
    initials: "PS",
  },
  {
    rating: 5,
    text: "From initial consultation to deployment, the entire process was smooth and professional. They built us a comprehensive ERP system that has streamlined our operations significantly. Their post-launch support has been exceptional, and they're always available to address any concerns promptly.",
    name: "Amit Patel",
    role: "CEO, Manufacturing Pro",
    initials: "AP",
  },
  {
    rating: 4,
    text: "Their team developed a sophisticated e-commerce platform for our business that handles high traffic effortlessly. The payment integration, inventory management, and analytics dashboard are all top-notch. They demonstrated great problem-solving skills and delivered quality code that's easy to maintain.",
    name: "Neha Gupta",
    role: "Founder, ShopSmart Online",
    initials: "NG",
  },
  {
    rating: 5,
    text: "We needed a cloud-based solution for our healthcare management system, and they delivered exceptionally well. The platform is secure, HIPAA compliant, and has improved our workflow efficiency by 40%. Their attention to detail and commitment to quality is commendable.",
    name: "Dr. Vikram Singh",
    role: "Director, HealthCare Plus",
    initials: "VS",
  },
  {
    rating: 4,
    text: "The custom CRM system they built has revolutionized how we manage our client relationships. It integrates perfectly with our existing tools, and the automation features have saved us countless hours. Highly recommend their services for any business looking for tailored software solutions.",
    name: "Sanjay Mehta",
    role: "Sales Director, BizGrow Inc",
    initials: "SM",
  },
];

const TestimonialsSection = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };

  return (
    // <section className="relative w-full py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">

    // <section className="relative w-full py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-br from-blue-50 via-sky-50 to-white overflow-hidden">

//     <section className="relative w-full py-20 px-4 md:px-8 lg:px-24
// bg-gradient-to-b from-white via-blue-50/20 to-white overflow-hidden">


<section className="relative w-full py-20 px-4 md:px-8 lg:px-24 
bg-gradient-to-b from-[#DBEAFE] to-[#EFF6FF]
overflow-hidden">

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative -ml-1 z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
                         
        </div>

          <div className="mb-20">
          <div className="max-w-4xl">
            <p className="text-black-600 text-sm font-semibold uppercase tracking-wider mb-4">
            Testimonials
            </p>
           {/* <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight whitespace-nowrap"> */}
           <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-snug">
  Trusted by Leading{" "}
  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
    Businesses
  </span>
</h2>


            <div className="w-20 h-1 bg-blue-600 mb-8"></div>
            <p className="text-xl text-gray-600 leading-relaxed">
               Hear from clients who have transformed their business with our custom software solutions and digital products.
            </p>
          </div>
        </div>
        

        <div className="relative">
          {/* Scrollable container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="flex-shrink-0 w-[340px] h-[400px] bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group"
              >
                <CardContent className="relative p-8 h-full flex flex-col">
                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? "text-yellow-400 fill-current"
                              : "text-gray-200 fill-current"
                          }`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <span className="font-semibold text-gray-900 text-sm">
                      {testimonial.rating}.0
                    </span>
                  </div>

                  {/* Quote icon */}
                  <div className="absolute top-5 right-6 text-blue-100 opacity-50 group-hover:opacity-100 transition-opacity">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Testimonial text */}
                  <p className="text-gray-700 text-sm leading-relaxed mb-6 flex-grow">
                    {testimonial.text}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6"></div>

                  {/* Author info */}
                  <div className="flex items-center mb-12 -ml-4 gap-4">
                    <Avatar className="w-12 h-12 ring-2 ring-blue-100 ring-offset-2">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold text-base">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 text-base">
                        {testimonial.name}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {testimonial.role}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="absolute -top-20 right-0 flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border-2 border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border-2 border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;