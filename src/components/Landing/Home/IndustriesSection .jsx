// import React, { useState, useEffect, useRef } from "react";

// const industries = [
//   {
//     title: "EdTech",
//     desc: "Learning platforms and LMS solutions designed for scalability, engagement and growth-stage users.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//       </svg>
//     ),
//     color: "blue",
//     stats: "Growth-Ready Solutions"
//   },
//   {
//     title: "FinTech",
//     desc: "Secure and compliant financial products with a strong focus on performance and reliability.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//     color: "green",
//     stats: "Security-First Builds"
//   },
//   {
//     title: "Healthcare",
//     desc: "Healthcare applications built with data security, compliance and smooth workflows in mind.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//       </svg>
//     ),
//     color: "red",
//     stats: "Compliance-Aware Design"
//   },
//   {
//     title: "E-Commerce",
//     desc: "Conversion-focused e-commerce platforms with scalable architecture and smooth user journeys.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//       </svg>
//     ),
//     color: "purple",
//     stats: "Conversion-Driven"
//   },
//   {
//     title: "Startups",
//     desc: "End-to-end MVP development helping founders validate ideas and scale confidently.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
//       </svg>
//     ),
//     color: "orange",
//     stats: "MVP & Early-Stage Focus"
//   },
//   {
//     title: "Real Estate",
//     desc: "Digital platforms for property management, listings and customer engagement.",
//     icon: (
//       <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//       </svg>
//     ),
//     color: "teal",
//     stats: "Scalable Platforms"
//   },
// ];

// const colorMap = {
//   blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", hover: "hover:border-blue-600" },
//   green:{ bg: "bg-green-50", text: "text-green-600", border: "border-green-200", hover: "hover:border-green-600" },
//   red:  { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", hover: "hover:border-red-600" },
//   purple:{ bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200", hover: "hover:border-purple-600" },
//   orange:{ bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200", hover: "hover:border-orange-600" },
//   teal: { bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-200", hover: "hover:border-teal-600" },
// };

// const IndustriesSection = () => {
//   const [hoveredIndex, setHoveredIndex] = useState(null);
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     // <section ref={sectionRef} className="py-20 bg-white">
// //     <section
// //   ref={sectionRef}
// //   className="py-20 bg-gradient-to-b from-blue-50 via-sky-50 to-white"
// // >

// // {/* <section
// //   ref={sectionRef}
// //   className="py-20 bg-gradient-to-b from-blue-100 via-blue-500 to-blue-100"
// // > */}

// <section className="py-32 bg-gradient-to-b from-[#3B82F6] to-[#60A5FA]  relative overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6">

//        <div className="mb-20 overflow-hidden">
//   <div className="max-w-4xl">
//     <p className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
//       We Serve
//     </p>

//     <h2 className="text-4xl md:text-5xl font-semibold mb-4 leading-snug flex overflow-hidden">
//       <span className="text-black inline-block animate-slideLeft">
//         Industries We&nbsp;
//       </span>

//       <span className="bg-gradient-to-r from-white to-white bg-clip-text text-transparent inline-block animate-slideRight">
//         Build&nbsp;
//       </span>

//       <span className="text-black inline-block animate-slideRight">
//         For.
//       </span>
//     </h2>

//     <div className="w-20 h-1 bg-white mb-8"></div>

//     <p className="text-xl text-white leading-relaxed">
//       IQPaths partners with startups and growing businesses to design, build
//       and scale digital products across key industries.
//     </p>
//   </div>
// </div>


//         {/* Cards */}
//         {/* Cards */}
// <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//   {industries.map((item, i) => {
//     const colors = colorMap[item.color];

//     return (
//       <div
//         key={i}
//         onMouseEnter={() => setHoveredIndex(i)}
//         onMouseLeave={() => setHoveredIndex(null)}
//         style={{ transitionDelay: `${i * 120}ms` }}
//         className={`
//           group rounded-xl p-8
//           transition-all duration-700 ease-out
//           shadow-md hover:shadow-xl
//           ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
//           ${colors.bg} ${colors.border} ${colors.hover}
//           ${hoveredIndex === i ? colors.border : ""}
//         `}
//       >
//         {/* Icon */}
//         <div
//           className={`
//             inline-flex p-3 rounded-lg
//             ${colors.text} ${colors.bg} mb-5
//             transition-transform duration-300
//             group-hover:scale-110
//           `}
//         >
//           {item.icon}
//         </div>

//         <h3 className="text-xl font-bold text-gray-900 mb-3">
//           {item.title}
//         </h3>

//         <p className="text-gray-700 text-sm leading-relaxed mb-4">
//           {item.desc}
//         </p>

//         <div className="flex items-center justify-between pt-4 border-t border-gray-100">
//           <span className="text-xs font-semibold uppercase tracking-wider">
//             {item.stats}
//           </span>
//         </div>
//       </div>
//     );
//   })}
// </div>

//         {/* CTA */}
//         <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
//           {/* <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
//             Discuss Your Idea
//           </button> */}
//           {/* <button className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:border-gray-400 transition">
//             Get in Touch
//           </button> */}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default IndustriesSection;

import React, { useState, useEffect, useRef } from "react";

const industries = [
  {
    title: "EdTech",
    desc: "Learning platforms and LMS solutions designed for scalability, engagement and growth-stage users.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    stats: "Growth-Ready Solutions",
  },
  {
    title: "FinTech",
    desc: "Secure and compliant financial products with a strong focus on performance and reliability.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    stats: "Security-First Builds",
  },
  {
    title: "Healthcare",
    desc: "Healthcare applications built with data security, compliance and smooth workflows in mind.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    stats: "Compliance-Aware Design",
  },
  {
    title: "E-Commerce",
    desc: "Conversion-focused e-commerce platforms with scalable architecture and smooth user journeys.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
    ),
    stats: "Conversion-Driven",
  },
  {
    title: "Startups",
    desc: "End-to-end MVP development helping founders validate ideas and scale confidently.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    stats: "MVP & Early-Stage Focus",
  },
  {
    title: "Real Estate",
    desc: "Digital platforms for property management, listings and customer engagement.",
    icon: (
      <svg
        className="w-10 h-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    stats: "Scalable Platforms",
  },
];

const IndustriesSection = () => {
  const scrollContainerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const leftRef = useRef(null);
  const [inView, setInView] = useState(false);

  const handleScroll = (e) => {
    const container = e.target;
    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight - container.clientHeight;
    const scrollProgress = scrollTop / scrollHeight;

    const index = Math.min(
      Math.floor(scrollProgress * industries.length),
      industries.length - 1
    );

    setCurrentIndex(Math.max(0, index));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.3 } // section 30% visible hote hi trigger
    );
    if (leftRef.current) observer.observe(leftRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    // <section className="py-32 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
    //  <section className="py-32 bg-[linear-gradient(180deg,rgba(0,62,144,1)_0%,rgba(113,174,255,1)_100%)] relative overflow-hidden">

    <section className="py-32 bg-gradient-to-b from-[#3B82F6] to-[#60A5FA]  relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16 relative z-10">
        {/* LEFT SIDE - Sticky Heading */}
        <div
  ref={leftRef}
  className={`lg:w-1/2 lg:sticky lg:top-32 h-fit transition-all duration-1000 ${
    inView ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
  }`}
>
  <p className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
    We Serve
  </p>

  <h2 className="text-5xl md:text-6xl font-bold  mb-6 leading-tight">
    Industries We <br />
    <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
      Build{" "} 
    </span>
    For.
  </h2>

  <div className="w-24 h-1.5 bg-gradient-to-r from-white to-blue-400 rounded-full mb-8"></div>

  <p className="text-xl text-white/70 leading-relaxed font-light max-w-xl">
    IQPaths partners with startups and growing businesses to design,
    build and scale digital products across key industries.
  </p>

  {/* Progress Indicator */}
  <div className="mt-12 flex items-center gap-2">
    {industries.map((_, idx) => (
      <div
        key={idx}
        className={`h-1.5 rounded-full transition-all duration-500 ${
          idx === currentIndex
            ? "w-12 bg-blue-600"
            : "w-6 bg-blue-200"
        }`}
      />
    ))}
  </div>
</div>

        {/* RIGHT SIDE - Scrollable Container with Stack Cards */}

        <div className="lg:w-1/2">

           <div className="mt-6 text-center">
              <p className="text-lg text-white flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4 animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
                Scroll to explore more
              </p>
            </div>
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="h-[600px] overflow-y-scroll scrollbar-hide relative"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/* Scroll Indicator */}

         
            {/* Inner container for scroll height */}
            <div
              style={{
                height: `${industries.length * 400}px`,
                position: "relative",
              }}
            >
              {/* Sticky container for cards */}
              <div className="sticky top-0 h-[700px]">
                <div className="relative w-full max-w-md mx-auto h-full flex items-center">
                  {/* All Cards Stacked */}
                  {industries.map((item, index) => {
                    const isActive = index === currentIndex;
                    const isPast = index < currentIndex;
                    const isFuture = index > currentIndex;

                    // Calculate offset for stacking effect
                    const offset = index - currentIndex;

                    return (
                      <div
                        key={index}
                        className="absolute inset-0 transition-all duration-700 ease-out"
                        style={{
                          transform: isPast
                            ? "translateY(-120%) scale(0.9)"
                            : isFuture
                            ? `translateY(${Math.min(
                                offset * 12,
                                40
                              )}px) scale(${1 - Math.min(offset * 0.03, 0.1)})`
                            : "translateY(0) scale(1)",
                          opacity: isPast
                            ? 0
                            : isFuture
                            ? Math.max(0.3, 1 - offset * 0.15)
                            : 1,
                          zIndex: industries.length - index,
                          pointerEvents: isActive ? "auto" : "none",
                        }}
                      >
                        {/* Card Content */}
                        <div className="relative w-full h-[480px] bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border-2 border-blue-200 p-10 overflow-hidden group hover:shadow-blue-200/50 transition-shadow duration-300">
                          {/* Decorative gradient blob */}
                          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                          {/* Icon */}
                          <div className="relative inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                            {item.icon}
                          </div>

                          {/* Counter */}
                          <div className="absolute top-6 right-6 text-sm font-bold text-blue-400 bg-blue-50 px-3 py-1 rounded-full">
                            {index + 1}/{industries.length}
                          </div>

                          {/* Content */}
                          <div className="relative">
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                              {item.desc}
                            </p>

                            {/* Stats Badge */}
                            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-500/30">
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {item.stats}
                            </div>
                          </div>

                          {/* Bottom decoration */}
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600"></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default IndustriesSection;
