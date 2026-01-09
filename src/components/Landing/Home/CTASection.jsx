const CTASection = () => {
  return (
    // <section className="py-20 bg-white border-t border-slate-200">

  <section className="py-20 md:-mt-44 
bg-gradient-to-b from-[#EFF6FF] to-white">




      {/* Bottom CTA Section */}
      <div className="max-w-7xl mx-auto px-4 mt-32 border-t border-gray-200 pt-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <h3 className="text-4xl font-light text-gray-900 mb-6">
              Let's create value together
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Tell us what you need. We'll work with you to explore what's possible
              and create a solution that delivers results.
            </p>
        <button className="
  px-8 py-3
  bg-gradient-to-r from-blue-600 to-blue-700
  text-white font-medium
  rounded-full
  shadow-md
  hover:shadow-lg hover:from-blue-700 hover:to-blue-800
  transform transition-all duration-300 ease-in-out
  flex items-center gap-3 group
">
  <span className="tracking-wide">Contact us</span>
  <svg
    className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1"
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

          {/* Right 3D Marquee Box */}
          <div className="relative flex items-center justify-center">
            <div className="flex z-10">

              {/* Left Panel */}
              <div
                className="relative w-[420px] h-[140px] overflow-hidden 
                           bg-blue-400 flex items-center justify-center
                           [transform-origin:right] 
                           [transform:perspective(160px)_rotateY(-15deg)]"
              >
                <span className="absolute animate-marquee-left left-full whitespace-nowrap">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-24 w-auto object-contain"
                  />
                </span>
              </div>

              {/* Right Panel */}
              <div
                className="relative w-[420px] h-[140px] overflow-hidden 
                           bg-blue-300 flex items-center justify-center
                           [transform-origin:left] 
                           [transform:perspective(160px)_rotateY(15deg)]"
              >
                <span className="absolute animate-marquee-right left-full whitespace-nowrap">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-24 w-auto object-contain"
                  />
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Animation CSS */}
      <style>
        {`
          @keyframes marquee {
            from { left: 100%; }
            to { left: -100%; }
          }

          .animate-marquee-left {
            animation: marquee 5s linear infinite;
          }

          .animate-marquee-right {
            animation: marquee 5s linear infinite;
            animation-delay: 2.5s;
          }
        `}
      </style>
    </section>
  );
};

export default CTASection;
