// import React from "react";

// const TeamGlimpses = () => {
//   return (
//     <section className="w-full py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 md:px-10">
//         {/* Section Title */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-[#003e90] mb-3">
//             Glimpses of Our Team
//           </h2>
//           <p className="text-gray-600 text-lg ml-12">
//             A peek into our vibrant team culture and memorable moments.
//           </p>
//         </div>

//         {/* Gallery */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {/* Large image */}
//           <div className="col-span-1 sm:col-span-2 lg:col-span-1">
//             <img
//               src="/src/assets/LandingPage/Team/2.jpg"
//               alt="Team Glimpse"
//               className="w-full h-full object-cover rounded-xl shadow-lg"
//             />
//           </div>                  
//           {/* Smaller images */}
//           <div className="grid grid-cols-2 gap-4 col-span-1 sm:col-span-2 lg:col-span-2">
//             <img
//               src="/src/assets/LandingPage/Team/1.jpg"
//               alt="Team Glimpse"
//               className="w-full h-full object-cover rounded-xl shadow-lg"
//             />
//             <img
//               src="/src/assets/LandingPage/Team/3 (1).JPG"
//               alt="Team Glimpse"
//               className="w-full h-full object-cover rounded-xl shadow-lg"
//             />
//             <img
//               src="/src/assets/LandingPage/Team/4.jpg"
//               alt="Team Glimpse"
//               className="w-full h-full object-cover rounded-xl shadow-lg"
//             />
//             <img
//               src="/src/assets/LandingPage/Team/5.jpg"
//               alt="Team Glimpse"
//               className="w-full h-full object-cover rounded-xl shadow-lg"
//             />          
//           </div>
          

//         </div>
//       </div>
//     </section>
//   );
// };

// export default TeamGlimpses;
// //=====================================================================================================


// //2. =====================================================================================================

// import React from "react";

// const TeamGlimpses = () => {
//   return (
//     <section className="w-full py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 md:px-10">
//         {/* Section Title */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-[#003e90] mb-3">
//             Glimpses of Our Team
//           </h2>
//           <p className="text-gray-600 text-lg">
//             A peek into our vibrant team culture and memorable moments.
//           </p>
//         </div>

//         {/* Gallery */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">

//           {/* ===== 3D Cube ===== */}
//           <div className="[perspective:900px] w-[220px] h-[200px]">
//             <div
//               className="
//                 relative w-full h-full
//                 [transform-style:preserve-3d]
//                 transition-transform duration-[1400ms] ease-in-out
//                 hover:[transform:rotateY(-270deg)]
//               "
//             >
//               {/* Front */}
//               <img
//                 src="/src/assets/LandingPage/Team/2.jpg"
//                 alt="Team"
//                 className="
//                   absolute inset-0 w-full h-full object-cover rounded-xl
//                   [transform:translateZ(110px)]
//                 "
//               />

//               {/* Back */}
//               <div
//                 className="
//                   absolute inset-0 rounded-xl bg-[#003e90] text-white
//                   flex flex-col items-center justify-center px-4 text-center
//                   [transform:rotateY(270deg)_translateZ(110px)]
//                 "
//               >
//                 <h3 className="text-lg font-semibold">Team Outing</h3>
//                 <p className="text-sm mt-2">
//                   Moments that bring us together
//                 </p>
//               </div>

//               {/* Left */}
//               <img
//                 src="/src/assets/LandingPage/Team/1.jpg"
//                 alt="Team"
//                 className="
//                   absolute inset-0 w-full h-full object-cover rounded-xl
//                   [transform:rotateY(-270deg)_translateX(110px)]
//                   [transform-origin:right]
//                 "
//               />

//               {/* Right */}
//               <img
//                 src="/src/assets/LandingPage/Team/3 (1).JPG"
//                 alt="Team"
//                 className="
//                   absolute inset-0 w-full h-full object-cover rounded-xl
//                   [transform:rotateY(180deg)_translateZ(110px)]
//                 "
//               />
//             </div>
//           </div>

//           {/* ===== Second Cube ===== */}
//           <div className="[perspective:900px] w-[220px] h-[200px]">
//             <div
//               className="
//                 relative w-full h-full
//                 [transform-style:preserve-3d]
//                 transition-transform duration-[1400ms] ease-in-out
//                 hover:[transform:rotateY(-270deg)]
//               "
//             >
//               <img
//                 src="/src/assets/LandingPage/Team/4.jpg"
//                 className="absolute inset-0 w-full h-full object-cover rounded-xl [transform:translateZ(110px)]"
//                 alt=""
//               />

//               <div
//                 className="
//                   absolute inset-0 rounded-xl bg-[#003e90] text-white
//                   flex flex-col items-center justify-center px-4 text-center
//                   [transform:rotateY(270deg)_translateZ(110px)]
//                 "
//               >
//                 <h3 className="text-lg font-semibold">Office Life</h3>
//                 <p className="text-sm mt-2">Work. Fun. Growth.</p>
//               </div>

//               <img
//                 src="/src/assets/LandingPage/Team/5.jpg"
//                 className="absolute inset-0 w-full h-full object-cover rounded-xl
//                 [transform:rotateY(-270deg)_translateX(110px)]
//                 [transform-origin:right]"
//                 alt=""
//               />

//               <img
//                 src="/src/assets/LandingPage/Team/2.jpg"
//                 className="absolute inset-0 w-full h-full object-cover rounded-xl
//                 [transform:rotateY(180deg)_translateZ(110px)]"
//                 alt=""
//               />
//             </div>
//           </div>

//           {/* ===== Normal Image (Balance ke liye) ===== */}
//           <img
//             src="/src/assets/LandingPage/Team/1.jpg"
//             alt="Team"
//             className="w-full h-[220px] object-cover rounded-xl shadow-lg"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TeamGlimpses;
// //=====================================================================================================

//// 3.======================================================
// import React, { useEffect, useRef } from "react";

// const images = [
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
// ];

// const TeamPhotoWall = () => {
//   const wallRef = useRef(null);
//   const scrollX = useRef(0);

//   useEffect(() => {
//     const onWheel = (e) => {
//       scrollX.current -= e.deltaY * 0.8;
//       if (wallRef.current) {
//         wallRef.current.style.transform = `rotateY(45deg) translateX(${scrollX.current}px)`;
//       }
//     };

//     window.addEventListener("wheel", onWheel);
//     return () => window.removeEventListener("wheel", onWheel);
//   }, []);

//   return (
//     <section className="relative h-screen overflow-hidden bg-[#090909] [perspective:1200px]">
      
//       {/* Title */}
//       <div className="absolute top-6 right-6 z-10 text-center text-gray-300 font-[Raleway]">
//         <h1 className="uppercase tracking-[0.3em] text-lg">
//           Reflective Photo Wall
//         </h1>
//         <p className="italic text-sm mt-1">by Team</p>
//       </div>

//       {/* Wall */}
//       <div
//         ref={wallRef}
//         className="
//           absolute left-0 top-1/2 -translate-y-1/2
//           flex flex-col gap-6
//           origin-left
//           [transform-style:preserve-3d]
//           transition-transform duration-100
//         "
//         style={{ transform: "rotateY(45deg)" }}
//       >
//         {[0, 1, 2].map((row) => (
//           <div key={row} className="flex gap-4 h-[240px]">
//             {images.map((img, i) => (
//               <div key={i} className="relative h-full">
                
//                 {/* Image */}
//                 <img
//                   src={img}
//                   alt=""
//                   className="h-full object-cover rounded-md shadow-xl"
//                 />

//                 {/* Reflection (only bottom row) */}
//                 {row === 2 && (
//                   <>
//                     <img
//                       src={img}
//                       alt=""
//                       className="
//                         absolute top-full mt-2
//                         h-full object-cover
//                         scale-y-[-1]
//                         opacity-30
//                         blur-[0.3px]
//                       "
//                     />
//                     <div
//                       className="
//                         absolute top-full mt-2
//                         h-full w-full
//                         bg-gradient-to-b
//                         from-[#090909] to-transparent
//                         pointer-events-none
//                       "
//                     />
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TeamPhotoWall;
// //=========================================================


// import React, { useState } from "react";

// const data = [
//   {
//     id: 1,
//     img: "/src/assets/LandingPage/Team/1.jpg",
//     title: "Team Outing",
//     subtitle: "Fun & bonding moments",
//   },
//   {
//     id: 2,
//     img: "/src/assets/LandingPage/Team/2.jpg",
//     title: "Work Culture",
//     subtitle: "Growing together",
//   },
//   {
//     id: 3,
//     img: "/src/assets/LandingPage/Team/3 (1).JPG",
//     title: "Celebrations",
//     subtitle: "Memorable days",
//   },
// ];

// const TeamExpandableGlimpses = () => {
//   const [openId, setOpenId] = useState(null);

//   return (
//     <section
//       className="relative min-h-screen flex items-center justify-center
//       bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')] bg-cover bg-center"
//     >
//       <div className="flex gap-4">
//         {data.map((item) => {
//           const isOpen = openId === item.id;

//           return (
//             <div key={item.id} className="relative w-[109px] h-[109px]">
//               <div
//                 onClick={() => setOpenId(isOpen ? null : item.id)}
//                 className={`
//                   absolute left-1/2 top-1/2 cursor-pointer
//                   transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
//                   shadow-xl rounded-md overflow-hidden bg-white
//                   ${isOpen
//                     ? "w-[330px] h-[330px] -translate-x-1/2 -translate-y-1/2 z-20"
//                     : "w-[109px] h-[109px] -translate-x-1/2 -translate-y-1/2 z-10"}
//                 `}
//               >
//                 {/* Image */}
//                 <div
//                   className="h-[180px] bg-cover bg-center"
//                   style={{ backgroundImage: `url(${item.img})` }}
//                 />

//                 {/* Text */}
//                 <div
//                   className={`
//                     px-6 pt-6 transition-transform duration-500
//                     ${isOpen ? "scale-100" : "scale-[0.62] origin-top"}
//                   `}
//                 >
//                   <div className="h-3 w-[80%] bg-gray-400/70 mb-4 rounded" />
//                   <div className="h-3 w-[60%] bg-gray-400/70 rounded" />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default TeamExpandableGlimpses;

// // ============================================================================// //

// import React, { useState } from "react";

// const data = [
//   {
//     id: 1,
//     img: "/src/assets/LandingPage/Team/1.jpg",
//     title: "Team Adventure",
//     subtitle: "Memorable moments together",
//   },
//   {
//     id: 2,
//     img: "/src/assets/LandingPage/Team/2.jpg",
//     title: "Office Trip",
//     subtitle: "Exploring beyond work",
//   },
//   {
//     id: 3,
//     img: "/src/assets/LandingPage/Team/3.jpg",
//     title: "Celebrations",
//     subtitle: "Wins & smiles",
//   },
// ];

// const ExpandableGlimpses = () => {
//   const [openId, setOpenId] = useState(null);

//   return (
//     <section
//       className="min-h-screen flex items-center justify-center bg-cover bg-center"
//       style={{
//         backgroundImage:
//           "url(http://www.magic4walls.com/wp-content/uploads/2014/05/minimalist-picture-bridge-river-dreaming-art-picture-landscape-sky.jpg)",
//       }}
//     >
//       <div className="flex gap-4">
//         {data.map((item) => {
//           const isOpen = openId === item.id;

//           return (
//             <div key={item.id} className="relative w-[109px] h-[109px]">
//               <div
//                 onClick={() =>
//                   setOpenId(isOpen ? null : item.id)
//                 }
//                 className={`
//                   absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
//                   bg-white rounded-md shadow-xl cursor-pointer overflow-hidden
//                   transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
//                   ${isOpen ? "w-[330px] h-[330px] z-20" : "w-[109px] h-[109px] z-10"}
//                 `}
//               >
//                 {/* Content */}
//                 <div
//                   className={`
//                     absolute inset-0 origin-top
//                     transition-transform duration-300
//                     ${isOpen ? "scale-100" : "scale-[0.62]"}
//                   `}
//                 >
//                   {/* Image */}
//                   <div
//                     className="h-[180px] bg-cover bg-center"
//                     style={{ backgroundImage: `url(${item.img})` }}
//                   />

//                   {/* Text */}
//                   <div className="p-6">
//                     <div className="h-[13px] bg-gray-400/70 w-4/5 mb-4 rounded" />
//                     <div className="h-[13px] bg-gray-400/70 w-3/5 rounded" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default ExpandableGlimpses;


// import React from "react";

// const photos = [
//   { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[10deg]", pos: "bottom-2 right-[365px]", size: "w-[300px]" },
//   { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[4deg]", pos: "top-[50px] right-[20px]", size: "w-[150px]" },
//   { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "-rotate-[5deg]", pos: "top-0 left-[400px]", size: "w-[75px]" },
//   { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", rotate: "-rotate-[20deg]", pos: "top-[10px] left-[495px]", size: "w-[200px]" },
//   { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", rotate: "rotate-[1deg]", pos: "bottom-0 right-0", size: "w-[150px]" },
  
// ];

// const TeamPolaroidAlbum = () => {
//   return (
//     <section className="bg-[#E9E9E9] py-20 overflow-hidden">
//       <div className="relative mx-auto h-[450px] max-w-[900px] min-w-[800px]">

//         {/* Title */}
//         <h1 className="absolute top-[150px] w-full text-center z-10">
//           <span className="bg-white px-4 py-2 border shadow-md text-lg font-semibold">
//             Team <span className="italic font-serif">&amp;</span> Moments
//           </span>
//         </h1>

//         {/* Polaroids */}
//         {photos.map((p) => (
//           <a
//             key={p.id}
//             href="#"
//             className={`
//               absolute ${p.pos} ${p.rotate}
//               bg-white border shadow-md
//               transition-transform duration-500
//               hover:rotate-0 hover:z-50
//               p-3 pb-6 text-[0.7em] text-gray-700
//             `}
//           >
//             <img
//               src={p.img}
//               alt="Team"
//               className={`${p.size} aspect-square object-cover mb-3`}
//             />
//             <span>Team memory</span>
//           </a>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;


// // ======================================================

// import React from "react";

// const photos = [
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
// ];

// const rotations = [
//   "rotate-3",
//   "-rotate-2",
//   "rotate-6",
//   "-rotate-6",
//   "rotate-1",
// ];

// const TeamPolaroidAlbum = () => {
//   return (
//     <section className="bg-[#E9E9E9] py-20">
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Title */}
//         <h2 className="text-center mb-16">
//           <span className="inline-block bg-white px-6 py-3 border shadow-md text-xl font-semibold">
//             Team <span className="italic font-serif">&amp;</span> Moments
//           </span>
//         </h2>

//         {/* Album Grid */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 place-items-center">
//           {photos.map((img, index) => (
//             <div
//               key={index}
//               className={`
//                 bg-white p-3 pb-6 shadow-lg border
//                 transition-all duration-500
//                 ${rotations[index % rotations.length]}
//                 hover:rotate-0 hover:scale-110 hover:z-20
//               `}
//             >
//               <img
//                 src={img}
//                 alt="Team"
//                 className="w-[160px] h-[160px] object-cover mb-3"
//               />
//               <p className="text-xs text-gray-600 text-center">
//                 Team memory
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;


// import React, { useState } from "react";

// const photos = [
//   { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[10deg]", pos: "bottom-2 right-[365px]", size: "w-[300px]" },
//   { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[4deg]", pos: "top-[50px] right-[20px]", size: "w-[150px]" },
//   { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "-rotate-[5deg]", pos: "top-0 left-[400px]", size: "w-[75px]" },
//   { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", rotate: "-rotate-[20deg]", pos: "top-[10px] left-[495px]", size: "w-[200px]" },
//   { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", rotate: "rotate-[1deg]", pos: "bottom-0 right-0", size: "w-[150px]" },

//   { id: 6, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[6deg]", pos: "top-[220px] left-[120px]", size: "w-[180px]" },
//   { id: 7, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[8deg]", pos: "bottom-[60px] left-[20px]", size: "w-[140px]" },
//   { id: 8, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "rotate-[12deg]", pos: "top-[80px] right-[250px]", size: "w-[120px]" },
// ];

// const TeamPolaroidAlbum = () => {
//   const [openId, setOpenId] = useState(null);

//   return (
//     <section className="bg-[#E9E9E9] py-20 overflow-hidden">
//       <div className="relative mx-auto h-[500px] max-w-[1000px]">

//         {/* Title */}
//         <h1 className="absolute top-[180px] w-full text-center z-10">
//           <span className="bg-white px-4 py-2 border shadow-md text-lg font-semibold">
//             Team <span className="italic font-serif">&amp;</span> Moments
//           </span>
//         </h1>

//         {/* Photos */}
//         {photos.map((p) => {
//           const isOpen = openId === p.id;

//           return (
//             <div
//               key={p.id}
//               onClick={() => setOpenId(isOpen ? null : p.id)}
//               className={`
//                 absolute cursor-pointer bg-white border shadow-lg p-3 pb-6
//                 transition-all duration-500 ease-in-out
//                 ${p.pos} ${p.rotate}
//                 ${isOpen 
//                   ? "z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.2] rotate-0"
//                   : "z-10 hover:z-20"}
//               `}
//             >
//               <img
//                 src={p.img}
//                 alt="Team"
//                 className={`${p.size} aspect-square object-cover mb-3`}
//               />
//               <span className="text-[0.7em] text-gray-700">
//                 Team memory
//               </span>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;

// // ===========================================

// import React, { useState } from "react";

// const photos = [
//   { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[10deg]", pos: "bottom-2 right-[365px]", size: "w-[300px]" },
//   { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[4deg]", pos: "top-[50px] right-[20px]", size: "w-[150px]" },
//   { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "-rotate-[5deg]", pos: "top-0 left-[400px]", size: "w-[75px]" },
//   { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", rotate: "-rotate-[20deg]", pos: "top-[10px] left-[495px]", size: "w-[200px]" },
//   { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", rotate: "rotate-[1deg]", pos: "bottom-0 right-0", size: "w-[150px]" },
// ];

// const TeamPolaroidAlbum = () => {
//   const [activeId, setActiveId] = useState(null);

//   return (
//     <section className="bg-[#E9E9E9] py-20 overflow-hidden">
//       <div className="relative mx-auto h-[450px] max-w-[900px] min-w-[800px]">

//         {/* Title */}
//         <h1 className="absolute top-[150px] w-full text-center z-10">
//           <span className="bg-white px-4 py-2 border shadow-md text-lg font-semibold">
//             Team <span className="italic font-serif">&amp;</span> Moments
//           </span>
//         </h1>

//         {/* Polaroids */}
//         {photos.map((p) => {
//           const isActive = activeId === p.id;

//           return (
//             <div
//               key={p.id}
//               onClick={() => setActiveId(isActive ? null : p.id)}
//               className={`
//                 absolute cursor-pointer bg-white border shadow-md
//                 p-3 pb-6 text-[0.7em] text-gray-700
//                 transition-all duration-500 ease-in-out

//                 ${isActive
//                   ? "z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.2] rotate-0"
//                   : `${p.pos} ${p.rotate} z-10 hover:z-20`}
//               `}
//             >
//               <img
//                 src={p.img}
//                 alt="Team"
//                 className={`${p.size} aspect-square object-cover mb-3`}
//               />
//               <span>Team memory</span>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;

////================================================

// import React, { useState } from "react";

// const photos = [
//   { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[10deg]", pos: "bottom-2 right-[365px]", size: "w-[300px]" },
//   { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[4deg]", pos: "top-[50px] right-[20px]", size: "w-[150px]" },
//   { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "-rotate-[5deg]", pos: "top-0 left-[400px]", size: "w-[75px]" },
//   { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", rotate: "-rotate-[20deg]", pos: "top-[10px] left-[495px]", size: "w-[200px]" },
//   { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", rotate: "rotate-[1deg]", pos: "bottom-0 right-0", size: "w-[150px]" },
// ];

// const TeamPolaroidAlbum = () => {
//   const [activeId, setActiveId] = useState(null);

//   return (
//     <section className="bg-[#E9E9E9] py-28 overflow-hidden relative">

//   {/* PREMIUM SECTION INTRO */}
//   <div className="text-center mb-16 relative">
    
//     {/* soft glow */}
//     <div className="absolute inset-0 flex justify-center">
//       <div className="w-72 h-72 bg-blue-200/30 blur-3xl rounded-full"></div>
//     </div>

//     <span className="relative inline-flex items-center gap-2 px-5 py-1.5 
//       rounded-full text-sm font-semibold tracking-wide
//       bg-gradient-to-r from-[#003e90] to-[#4f7cff] text-white shadow-md">
//       Our Culture
//     </span>

//     <h2 className="relative mt-6 text-4xl md:text-5xl font-extrabold text-[#003e90]">
//       Glimpses of Our Team
//     </h2>

//     <div className="relative mx-auto mt-5 w-24 h-[3px] bg-gradient-to-r from-[#003e90] to-[#4f7cff] rounded-full"></div>

//     <p className="relative mt-6 max-w-2xl mx-auto text-lg text-gray-700 leading-relaxed">
//       A visual journey of collaboration, creativity, and moments that
//       define who we are beyond work.
//     </p>
//   </div>

//       {/* POLAROID WALL */}
//       <div className="relative mx-auto h-[450px] max-w-[900px] min-w-[800px]">
//         {photos.map((p) => {
//           const isActive = activeId === p.id;

//           return (
//             <div
//               key={p.id}
//               onClick={() => setActiveId(isActive ? null : p.id)}
//               className={`
//                 absolute cursor-pointer bg-white border shadow-md
//                 p-3 pb-6 text-[0.7em] text-gray-700
//                 transition-all duration-500 ease-in-out
//                 ${
//                   isActive
//                     ? "z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.2] rotate-0"
//                     : `${p.pos} ${p.rotate} z-10 hover:z-20`
//                 }
//               `}
//             >
//               <img
//                 src={p.img}
//                 alt="Team"
//                 className={`${p.size} aspect-square object-cover mb-3`}
//               />
//               <span>Team memory</span>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;

// import React, { useState } from "react";

// const photos = [
//   { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", rotate: "rotate-[10deg]", pos: "bottom-2 right-[365px]", size: "w-[300px]" },
//   { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", rotate: "-rotate-[4deg]", pos: "top-[50px] right-[20px]", size: "w-[150px]" },
//   { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", rotate: "-rotate-[5deg]", pos: "top-0 left-[400px]", size: "w-[75px]" },
//   { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", rotate: "-rotate-[20deg]", pos: "top-[10px] left-[495px]", size: "w-[200px]" },
//   { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", rotate: "rotate-[1deg]", pos: "bottom-0 right-0", size: "w-[150px]" },
// ];

// const TeamPolaroidAlbum = () => {
//   const [activeId, setActiveId] = useState(null);

//   return (
//     <section className="bg-gradient-to-b from-[#0924ae] to-[#4f7cff] py-28 overflow-hidden relative">

//       {/* SECTION INTRO */}
//       <div className="text-center mb-16 text-white">
//         <span className="inline-block px-5 py-1.5 rounded-full text-sm font-semibold bg-white/15">
//           Our Culture
//         </span>

//         <h2 className="mt-6 text-4xl md:text-5xl font-extrabold">
//           Glimpses of Our Team
//         </h2>

//         <p className="mt-5 max-w-2xl mx-auto text-lg text-white/80">
//           Moments that showcase collaboration, creativity, and the people
//           who make everything possible.
//         </p>
//       </div>

//       {/* POLAROID WALL */}
//       <div className="relative mx-auto h-[450px] max-w-[900px] min-w-[800px]">

//         {photos.map((p) => {
//           const isActive = activeId === p.id;

//           return (
//             <div
//               key={p.id}
//               onClick={() => setActiveId(isActive ? null : p.id)}
//               className={`
//                 absolute cursor-pointer bg-white border shadow-xl
//                 p-3 pb-6 text-[0.7em] text-gray-700
//                 transition-all duration-500 ease-in-out
//                 ${
//                   isActive
//                     ? `
//                       z-50 left-1/2 top-1/2 
//                       -translate-x-1/2 -translate-y-1/2 
//                       rotate-0
//                       w-[520px] h-[520px]
//                     `
//                     : `${p.pos} ${p.rotate} z-10 hover:z-20`
//                 }
//               `}
//             >
//               <img
//                 src={p.img}
//                 alt="Team"
//                 className={`
//                   object-cover mb-3
//                   ${isActive ? "w-full h-full" : `${p.size} aspect-square`}
//                 `}
//               />

//               {!isActive && <span>Team memory</span>}
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default TeamPolaroidAlbum;

// // ==================================

// import React from "react";

// const photos = [
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
// ];

// const HexGallery = () => {
//   return (
//     <div className="relative mx-auto w-[600px] h-[350px]">

//       {photos.map((img, index) => (
//         <div
//           key={index}
//           className={`
//             absolute cursor-pointer
//             w-[200px] h-[200px] p-[6px]
//             bg-gradient-to-b from-gray-400 to-gray-200
//             transition-transform duration-300
//             hover:scale-125 hover:z-20
//             [clip-path:polygon(50%_0%,95%_25%,95%_75%,50%_100%,5%_75%,5%_25%)]
//           `}
//           style={{
//             top:
//               index === 1 || index === 3 ? "0px" : "90px",
//             left:
//               index === 0
//                 ? "0px"
//                 : index === 1
//                 ? "120px"
//                 : index === 2
//                 ? "240px"
//                 : index === 3
//                 ? "360px"
//                 : "480px",
//           }}
//         >
//           {/* shine */}
//           <span
//             className="
//               absolute -top-5 -left-20 w-[300px] h-[60px]
//               bg-white/40 rotate-45
//               transition-transform duration-500
//               hover:translate-y-[250%] hover:-translate-x-[100px]
//             "
//           />

//           <img
//             src={img}
//             alt="team"
//             className="
//               w-full h-full object-cover
//               [clip-path:polygon(50%_0%,95%_25%,95%_75%,50%_100%,5%_75%,5%_25%)]
//             "
//           />
//         </div>
//       ))}

//       {/* shadow */}
//       <div className="
//         absolute bottom-[-30px] left-[120px]
//         w-[350px] h-[40px] rounded-full
//         bg-[radial-gradient(#805d78,rgba(0,0,0,0)_70%)]
//       " />
//     </div>
//   );
// };

// export default HexGallery;

// // ==============================================

// import { Badge } from "lucide-react";
// import React, { useState } from "react";

// const images = [
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/5.jpg",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
//   "/src/assets/LandingPage/Team/1.jpg",
//   "/src/assets/LandingPage/Team/2.jpg",
//   "/src/assets/LandingPage/Team/3 (1).JPG",
//   "/src/assets/LandingPage/Team/4.jpg",
//   "/src/assets/LandingPage/Team/5.jpg",
// ];


// const MasonryGallery = () => {
//   const [activeImg, setActiveImg] = useState(null);

//   return (
//     <section className="bg-gradient-to-b from-[#2848ea] to-[#1d51ed] py-24 px-6">
//       {/* Heading */}
    

//       {/* Masonry */}
//       <div className="max-w-[1200px] mx-auto px-6">
//   <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
//     {images.map((src, index) => (
//       <div
//         key={index}
//         className="mb-4 break-inside-avoid cursor-pointer hover:scale-105 transition-transform"
//         onClick={() => setActiveImg(src)}
//       >
//         <img
//           src={src}
//           alt="Team"
//           className="w-full rounded-xl shadow-lg object-cover"
//         />
//       </div>
//     ))}
//   </div>
// </div>


//       {/* Fullscreen */}
//       {activeImg && (
//         <div
//           className="
//             fixed inset-0 z-50 bg-black/80
//             flex items-center justify-center
//           "
//           onClick={() => setActiveImg(null)}
//         >
//           <img
//             src={activeImg}
//             alt="Team"
//             className="
//               max-w-[90%] max-h-[90%]
//               rounded-xl shadow-2xl
//               animate-[zoomIn_0.8s_ease]
//             "
//           />
//         </div>
//       )}

//       {/* Animation */}
//       <style>{`
//         @keyframes zoomIn {
//           from {
//             transform: scale(0.5) rotate(-20deg);
//             filter: blur(4px);
//           }
//           to {
//             transform: scale(1) rotate(0);
//             filter: blur(0);
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default MasonryGallery;

// //===============================

import React, { useState } from "react";

const photos = [
  { id: 1, img: "/src/assets/LandingPage/Team/1.jpg", size: "w-[180px] h-[180px]", rotate: "rotate-[12deg]" },
  { id: 2, img: "/src/assets/LandingPage/Team/2.jpg", size: "w-[150px] h-[150px]", rotate: "-rotate-[6deg]" },
  { id: 3, img: "/src/assets/LandingPage/Team/3 (1).JPG", size: "w-[200px] h-[200px]", rotate: "rotate-[4deg]" },
  { id: 4, img: "/src/assets/LandingPage/Team/4.jpg", size: "w-[160px] h-[160px]", rotate: "-rotate-[10deg]" },
  { id: 5, img: "/src/assets/LandingPage/Team/5.jpg", size: "w-[170px] h-[170px]", rotate: "rotate-[8deg]" },
];

const TeamPolaroidAlbum = () => {
  const [activeId, setActiveId] = useState(null);

  // Stylish random positions
  const desktopPositions = [
    { top: 10, right: 10 },
    { top: 100, right: 160 },
    { top: 60, right: 440 },
    { top: 230, right: 260 },
    { top: 30, right: 280 },
  ];

    // Random positions for mobile (staggered)
  const mobilePositions = [
    { top: 0, left: 20 },
    { top: 60, left: 80 },
    { top: 130, left: 40 },
    { top: 200, left: 100 },
    { top: 270, left: 60 },
  ];

  return (
  <section className="relative bg-gradient-to-b from-[#062348] to-[#022690] py-28 overflow-hidden md:h-[650px] h-[900px] bg-blue-700">


      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 px-6">
        
        {/* LEFT CONTENT - 40% */}
        <div className="lg:w-[40%] flex flex-col justify-center gap-6 px-6 lg:px-8">
          {/* Badge */}
         <div className="flex justify-start mb-6">
  <div className="flex items-center md:-mt-44 -mt-28 -ml-10 gap-4">
    {/* ICON */}
     <span
      className="
        w-10 h-10 flex items-center justify-center
        rounded-full bg-white/15 text-white
        text-lg
        animate-fade-in 
        [--animation-delay:0ms]
      "
    >
      ✦
    </span>

    {/* LABEL */}
    <span
      className="
        relative  text-[#ffffff]
        text-xl md:text-2xl
        font-semibold tracking-wide
        animate-fade-in 
        [--animation-delay:120ms]

        after:content-['']
        after:absolute after:left-1/2 after:-bottom-2
        after:-translate-x-1/2
        after:w-12 after:h-[2px]
        after:bg-[#e0eeff]
      "
    >
      Our Culture
    </span>
  </div>
</div>


          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold leading-snug text-white drop-shadow-lg md:-mt-20 -mt-10 ml-20">
            <span className="block">Glimpses of</span>
            <span className="block text-[#ffd700]">Our Team</span>
          </h2>

          {/* Subheading */}
          <h3 className="text-xl md:text-2xl text-white/80 font-medium tracking-wide -mb-7">
            Creativity. Collaboration. Innovation.
          </h3>

          {/* Description */}
          <p className="text-lg text-white/80 leading-relaxed tracking-wide">
            Discover moments that showcase how our <span className="font-semibold text-[#ffd700]">team excels</span> in <span className="underline decoration-[#ffffff60]">creativity</span>, collaboration, and innovation. Every project reflects <span className="italic text-white/90">passion and expertise</span> that brings ideas to life.
          </p>
        </div>

      {/* RIGHT PHOTOS */}
        <div className="lg:w-[60%] w-full relative h-[500px] flex justify-center lg:justify-end mt-10 lg:mt-0">
          
          {/* Desktop Polaroids */}
          {photos.map((p, index) => {
            const isActive = activeId === p.id;
            const pos = desktopPositions[index];

            return (
              <div
                key={p.id}
                onClick={() => setActiveId(isActive ? null : p.id)}
                className={`
                  absolute lg:block hidden cursor-pointer bg-white border shadow-xl p-2 text-gray-700 transition-all duration-500 ease-in-out
                  ${isActive ? "z-50 rotate-0 w-[520px] h-[520px]" : `z-10 hover:z-20 ${p.rotate}`}
                `}
                style={{
                  top: isActive ? "50%" : `${pos.top}px`,
                  right: isActive ? "50%" : `${pos.right}px`,
                  transform: isActive ? "translate(-50%, -50%)" : undefined,
                }}
              >
                <img
                  src={p.img}
                  alt="Team"
                  className={`object-cover rounded-lg ${isActive ? "w-full h-full" : p.size}`}
                />
                {!isActive && <span className="text-[0.7em] text-gray-700 mt-1 block">Team memory</span>}
              </div>
            );
          })}

          {/* Mobile Polaroids */}
         <div className="lg:hidden relative w-full mt-6">
  <div className="flex gap-4 overflow-x-auto px-4 pb-6">
    {photos.map((p, index) => {
      const mobileRotate = [
        "rotate-[2deg]",
        "-rotate-[3deg]",
        "rotate-[1deg]",
        "-rotate-[2deg]",
        "rotate-[3deg]",
      ];

      return (
        <div
          key={p.id}
          onClick={() => setActiveId(p.id)}
          className={`relative shrink-0 cursor-pointer bg-white p-2 rounded-xl shadow-lg ${mobileRotate[index]}`}
        >
          <img
            src={p.img}
            alt="Team"
            className="w-40 h-40 object-cover rounded-lg"
          />
          <span className="block text-[0.7em] text-gray-600 mt-1 text-center">
            Team memory
          </span>
        </div>
      );
    })}
  </div>

  {/* MOBILE CENTER OVERLAY */}
  {activeId && (
    <div
      className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={() => setActiveId(null)}
    >
      <div
        className="relative bg-white p-3 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photos.find((p) => p.id === activeId).img}
          alt="Team"
          className="w-full max-w-[320px] h-auto rounded-xl"
        />

        {/* Close Button */}
        <button
          onClick={() => setActiveId(null)}
          className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-black shadow flex items-center justify-center text-lg"
        >
          ×
        </button>
      </div>
    </div>
  )}
</div>

        </div>
      </div>

    </section>
  );
};

export default TeamPolaroidAlbum;
