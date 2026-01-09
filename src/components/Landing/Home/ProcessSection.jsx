// import { motion } from "framer-motion";

// const processSteps = [
//   {
//     step: "01",
//     title: "Requirement Analysis",
//     desc: "We understand your business objectives and technical requirements.",
//   },
//   {
//     step: "02",
//     title: "UI/UX Design",
//     desc: "User-focused, scalable and visually consistent product design.",
//   },
//   {
//     step: "03",
//     title: "Development",
//     desc: "Clean, secure and high-performance code implementation.",
//   },
//   {
//     step: "04",
//     title: "Testing & QA",
//     desc: "Rigorous testing to ensure quality, security and reliability.",
//   },
//   {
//     step: "05",
//     title: "Deployment & Support",
//     desc: "Smooth launch with ongoing maintenance and support.",
//   },
// ];

// // Container for stagger animation
// const container = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.25 } },
// };

// // Card animation
// const item = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
// };

// // Line animation
// const lineVariants = {
//   hidden: { scaleX: 0 },
//   visible: { scaleX: 1, transition: { duration: 0.7, ease: "easeInOut" } },
// };

// const ProcessSection = () => {
//   return (
//     // <section className="py-24 bg-white">

//     <section className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white">

//       <div className="max-w-7xl mx-auto px-6">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-20"
//         >
//           <h2 className="text-4xl font-bold text-gray-900">
//             How IQPaths Works
//           </h2>
//           <p className="mt-4 ml-2 text-gray-600 max-w-2xl mx-auto">
//             A transparent, agile-driven process to deliver scalable digital products.
//           </p>
//         </motion.div>

//         {/* Steps */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-5 gap-10 relative"
//         >
//           {processSteps.map((step, i) => (
//             <motion.div
//               key={i}
//               variants={item}
//               className="
//                 relative
//                 bg-white
//                 border border-gray-200
//                 rounded-2xl
//                 p-6
//                 text-center
//                 shadow-md
//                 hover:shadow-xl
//                 transition-all duration-300
//                 group
//               "
//             >
//               {/* Step number */}
//               <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
//                 {step.step}
//               </div>

//               <h3 className="font-semibold text-gray-900 mb-2">
//                 {step.title}
//               </h3>
//               <p className="text-sm text-gray-600 leading-relaxed">
//                 {step.desc}
//               </p>

//               {/* Connector line (desktop only) */}
//               {i !== processSteps.length - 1 && (
//                 <motion.div
//                   className="hidden md:block absolute top-1/2 -right-6 h-[2px] bg-blue-200 origin-left"
//                   variants={lineVariants}
//                 />
//               )}
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default ProcessSection;

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const processSteps = [
  {
    step: "01",
    title: "Requirement Analysis",
    desc: "We understand your business objectives and technical requirements.",
  },
  {
    step: "02",
    title: "UI/UX Design",
    desc: "User-focused, scalable and visually consistent product design.",
  },
  {
    step: "03",
    title: "Development",
    desc: "Clean, secure and high-performance code implementation.",
  },
  {
    step: "04",
    title: "Testing & QA",
    desc: "Rigorous testing to ensure quality, security and reliability.",
  },
  {
    step: "05",
    title: "Deployment & Support",
    desc: "Smooth launch with ongoing maintenance and support.",
  },
];

// Container for stagger animation
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.25 } },
};

// Card animation
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Line animation
const lineVariants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.7, ease: "easeInOut" } },
};

const ProcessSection = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // sirf first time ke liye
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    // <section className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white">

  //  <section className="py-24 bg-gradient-to-b from-blue-200 via-blue-100 to-blue-50">

  //  <section className="py-24 bg-[linear-gradient(180deg,rgba(112,174,255,1)_0%,rgba(229,240,255,1)_100%)]" >

<section className="py-24 bg-gradient-to-b from-[#60A5FA] to-[#93C5FD] ">


      <div className="max-w-7xl mx-auto px-6">

<div ref={sectionRef} className="mb-20 overflow-hidden">
      <div className="max-w-4xl">
        <p className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
          Our Process
        </p>

        <h2 className="text-4xl md:text-5xl font-semibold mb-4 leading-snug flex overflow-hidden">
          <span
            className={`text-black inline-block ${
              inView ? "animate-slideLeft" : "opacity-0 -translate-x-full"
            }`}
          >
            How IQPaths&nbsp;
          </span>

          <span
            className={`bg-gradient-to-r from-white to-white bg-clip-text text-transparent inline-block ${
              inView ? "animate-slideRight" : "opacity-0 translate-x-full"
            }`}
          >
            Works.
          </span>
        </h2>

        <div className="w-20 h-1 bg-white mb-8"></div>

        <p className="text-xl text-white/80 leading-relaxed">
          A transparent, agile-driven process to deliver scalable digital products.
        </p>
      </div>
    </div>


        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
      
        </motion.div>
{/* Steps with Process Line */}
<motion.div
  variants={container}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="relative grid grid-cols-1 md:grid-cols-5 gap-10"
>
  {processSteps.map((step, i) => (
    <motion.div
      key={i}
      variants={item}
      className="
        relative
        bg-white
        border border-gray-200
        rounded-2xl
        p-6
        text-center
        shadow-md
        hover:shadow-xl
        transition-all duration-300
        group
        z-10
      "
    >
      {/* Step number */}
      <div className="relative z-20 w-12 h-12 mx-auto mb-4 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
        {step.step}
      </div>

      <h3 className="font-semibold text-gray-900 mb-2">
        {step.title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        {step.desc}
      </p>

      {/* 🔗 Desktop Connector Line (Front) */}
      {i !== processSteps.length - 1 && (
        <motion.div
          className="
            hidden md:block
            absolute top-1/2 right-[-3.5rem]
            w-14 h-[2px]
            bg-blue-900
            origin-left
            z-30
            pointer-events-none
          "
          variants={lineVariants}
        />
      )}

      {/* 🔻 Mobile Vertical Line (Front) */}
      {i !== processSteps.length - 1 && (
        <motion.div
          className="
            md:hidden
            absolute left-1/2 -bottom-8
            w-[2px] h-8
            bg-blue-400
            origin-top
            z-30
            pointer-events-none
          "
          variants={lineVariants}
        />
      )}
    </motion.div>
  ))}
</motion.div>


      </div>
    </section>
  );
};

export default ProcessSection;
