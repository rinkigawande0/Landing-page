import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const techStack = [
  { name: "React", category: "Frontend", icon: "⚛️", color: "from-cyan-400 to-blue-500" },
  { name: "Next.js", category: "Frontend", icon: "▲", color: "from-gray-700 to-gray-900" },
  { name: "Node.js", category: "Backend", icon: "⬢", color: "from-green-500 to-green-700" },
  { name: "Python", category: "Backend", icon: "🐍", color: "from-blue-400 to-yellow-400" },
  { name: "Flask", category: "Backend", icon: "🧪", color: "from-gray-600 to-gray-800" },
  { name: "MySQL", category: "Database", icon: "🐬", color: "from-blue-500 to-blue-700" },
  { name: "MongoDB", category: "Database", icon: "🍃", color: "from-green-600 to-green-800" },
  { name: "AWS", category: "Cloud", icon: "☁️", color: "from-orange-400 to-orange-600" },
  { name: "Docker", category: "DevOps", icon: "🐳", color: "from-blue-400 to-blue-600" },
  { name: "TypeScript", category: "Frontend", icon: "TS", color: "from-blue-600 to-blue-800" },
  { name: "Redis", category: "Database", icon: "⚡", color: "from-red-500 to-red-700" },
  { name: "Kubernetes", category: "DevOps", icon: "☸️", color: "from-blue-500 to-indigo-600" },
];

const categories = ["All", "Frontend", "Backend", "Database", "Cloud", "DevOps"];

const TechnologiesSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const filteredTech =
    activeCategory === "All"
      ? techStack
      : techStack.filter((tech) => tech.category === activeCategory);

  const radius = 150; // pop-up spread radius

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-[#93C5FD] to-[#BFDBFE] relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-20">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider mb-4">
              Tech Stack
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-snug">
              Technologies We{" "}
             <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Use.
              </span>
            </h2>
 <div className="w-20 h-1 bg-blue-600 mb-8"></div>

            <p className="text-xl text-gray-600 leading-relaxed">
              IQPaths leverages modern, scalable and secure technologies to build
              high-performance digital solutions.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200 scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-blue-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Tech Cards Grid with POP-UP Animation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 relative">
          {filteredTech.map((tech, i) => {
            const angle = (i / filteredTech.length) * Math.PI * 2;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            return (
              <motion.div
                key={i}
                initial={{ x, y, opacity: 0, scale: 0.5 }}
                animate={
                  inView
                    ? { x: 0, y: 0, opacity: 1, scale: 1 }
                    : { x, y, opacity: 0, scale: 0.5 }
                }
                transition={{
                  duration: 0.8,
                  delay: i * 0.05,
                  type: "spring",
                  stiffness: 120,
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                {/* Card */}
                <div
                  className={`
                  relative bg-white border-2 border-gray-100 rounded-2xl p-6 text-center
                  transition-all duration-500 cursor-pointer
                  ${
                    hoveredIndex === i
                      ? "shadow-2xl shadow-blue-200/50 -translate-y-3 border-blue-200"
                      : "shadow-sm hover:shadow-xl"
                  }
                `}
                >
                  {/* Gradient Background on Hover */}
                  <div
                    className={`
                    absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500
                    bg-gradient-to-br ${tech.color}
                  `}
                  ></div>

                  {/* Icon */}
                  <div
                    className={`
                    relative w-16 h-16 mx-auto mb-4 rounded-xl 
                    bg-gradient-to-br ${tech.color}
                    flex items-center justify-center text-white font-bold text-2xl
                    transition-all duration-500
                    ${hoveredIndex === i ? "scale-110 rotate-6" : "scale-100"}
                    shadow-lg
                  `}
                  >
                    {tech.icon}
                  </div>

                  {/* Tech Name */}
                  <h3
                    className={`
                    font-bold text-gray-900 mb-1 transition-colors duration-300
                    ${hoveredIndex === i ? "text-blue-600" : ""}
                  `}
                  >
                    {tech.name}
                  </h3>

                  {/* Category Badge */}
                  <span className="inline-block text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {tech.category}
                  </span>

                  {/* Hover Effect Border */}
                  <div
                    className={`
                    absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.color}
                    opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none
                  `}
                  ></div>
                </div>

                {/* Glow Effect */}
                <div
                  className={`
                  absolute inset-0 rounded-2xl blur-xl bg-gradient-to-br ${tech.color}
                  opacity-0 group-hover:opacity-30 transition-all duration-500 -z-10
                `}
                ></div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {techStack.length}+
            </div>
            <div className="text-gray-600 mt-2">Technologies</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-gray-600 mt-2">Modern Stack</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-gray-600 mt-2">Performance</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ∞
            </div>
            <div className="text-gray-600 mt-2">Scalability</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;


// //2
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useInView } from "react-intersection-observer";

// const techStack = [
//   { 
//     name: "React", 
//     category: "Frontend",
//     icon: "⚛️",
//     color: "from-cyan-400 to-blue-500"
//   },
//   { 
//     name: "Next.js", 
//     category: "Frontend",
//     icon: "▲",
//     color: "from-gray-700 to-gray-900"
//   },
//   { 
//     name: "Node.js", 
//     category: "Backend",
//     icon: "⬢",
//     color: "from-green-500 to-green-700"
//   },
//   { 
//     name: "Python", 
//     category: "Backend",
//     icon: "🐍",
//     color: "from-blue-400 to-yellow-400"
//   },
//   { 
//     name: "Flask", 
//     category: "Backend",
//     icon: "🧪",
//     color: "from-gray-600 to-gray-800"
//   },
//   { 
//     name: "MySQL", 
//     category: "Database",
//     icon: "🐬",
//     color: "from-blue-500 to-blue-700"
//   },
//   { 
//     name: "MongoDB", 
//     category: "Database",
//     icon: "🍃",
//     color: "from-green-600 to-green-800"
//   },
//   { 
//     name: "AWS", 
//     category: "Cloud",
//     icon: "☁️",
//     color: "from-orange-400 to-orange-600"
//   },
//   { 
//     name: "Docker", 
//     category: "DevOps",
//     icon: "🐳",
//     color: "from-blue-400 to-blue-600"
//   },
//   { 
//     name: "TypeScript", 
//     category: "Frontend",
//     icon: "TS",
//     color: "from-blue-600 to-blue-800"
//   },
//   { 
//     name: "Redis", 
//     category: "Database",
//     icon: "⚡",
//     color: "from-red-500 to-red-700"
//   },
//   { 
//     name: "Kubernetes", 
//     category: "DevOps",
//     icon: "☸️",
//     color: "from-blue-500 to-indigo-600"
//   },
// ];

// const TechnologiesSection = () => {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const { ref: sectionRef, inView } = useInView({
//     triggerOnce: true,
//     threshold: 0.3,
//   });

//   const filteredTech =
//     activeCategory === "All"
//       ? techStack
//       : techStack.filter((tech) => tech.category === activeCategory);

//   const radius = 150; // circle radius for animation

//   return (
//   <section
//   ref={sectionRef}
//   className="relative py-24 bg-gradient-to-b from-blue-500 via-blue-400 to-blue-400 overflow-hidden"
// >


//       <div className="max-w-7xl mx-auto px-6 relative z-10">
//         {/* Heading */}     
//         <div className="mb-20">
//   <div className="max-w-4xl">
//     <p className="text-purple-600 text-sm font-semibold uppercase tracking-wider mb-4">
//        Tech Stack
//     </p>

//     <h2 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight">
//      Technologies We Use
//     </h2>

//     <div className="w-20 h-1 bg-purple-600 mb-8"></div>

//     <p className="text-xl text-gray-600 leading-relaxed">
//         IQPaths leverages modern, scalable and secure technologies to build
//             high-performance digital solutions.
//     </p>
//   </div>
// </div>

//         {/* Tech Cards Grid */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 relative">
//           {filteredTech.map((tech, i) => {
//             // Calculate circular offset
//             const angle = (i / filteredTech.length) * Math.PI * 2;
//             const x = radius * Math.cos(angle);
//             const y = radius * Math.sin(angle);

//             return (
//               <motion.div
//                 key={tech.name}
//                 initial={{ x, y, opacity: 0, scale: 0.5 }}
//                 animate={
//                   inView
//                     ? { x: 0, y: 0, opacity: 1, scale: 1 }
//                     : { x, y, opacity: 0, scale: 0.5 }
//                 }
//                 transition={{ duration: 0.8, delay: i * 0.05, type: "spring", stiffness: 120 }}
//                 className="relative group"
//               >
//                 {/* Card */}
//                 <div className="relative bg-white border-2 border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer">
//                   {/* Icon */}
//                   <div
//                     className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-white font-bold text-2xl shadow-lg`}
//                   >
//                     {tech.icon}
//                   </div>

//                   {/* Name */}
//                   <h3 className="font-bold text-gray-900 mb-1">{tech.name}</h3>

//                   {/* Category */}
//                   <span className="inline-block text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
//                     {tech.category}
//                   </span>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TechnologiesSection;