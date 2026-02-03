// import React from 'react';



// const Hero = () => {
//   return (
//     <div className="relative min-h-screen w-full overflow-x-hidden bg-slate-950">
    

//       {/* 2. Hero Section Container */}
//       <main className="relative h-screen w-full flex items-center justify-center">
        
//         {/* Background Image with Overlay */}
//         <div 
//           className="absolute inset-0 z-0"
//           style={{
//             backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070')`,
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//           }}
//         >
//           {/* Dark Gradient Overlay for readability */}
//           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-950"></div>
//         </div>

//         {/* 3. Hero Content (Text & Buttons) */}
//         <div className="relative z-10 text-center px-4 max-w-6xl mx-auto mt-2">
//            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-snug mb-40 px-4 max-w-8xl font-['Roboto']">
//                 Empowering IT Innovation Through Expert Consulting
   
//                    & Strategic Advisory
//            </h1>

//           {/* <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-20 leading-relaxed  ">
//             We deliver cutting-edge technology solutions to help your business 
//             scale globally and stay ahead of the digital curve.
//           </p> */}

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 border-red-500 mb-15 ">
//             <button className="w-full sm:w-auto px-8 py-2 bg-white text-slate-950 font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-lg">
//               USA COMPANY VALUE CALCULATOR
//             </button>
//             <button className="w-full sm:w-auto px-8 py-2 bg-transparent border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 backdrop-blur-md transition-all">
//               INDIAN COMPANY VALUE CALCULATOR
//             </button>
//           </div>
//         </div>

//         {/* 4. Bottom Pagination (Same as in image) */}
//         <div className="absolute bottom-21 left-5-translate-x-1/2 flex gap-2">
//           <span className="w-3 h-3 rounded-full bg-blue-500"></span>
//           <span className="w-3 h-3 rounded-full bg-white/30 hover:bg-white/50 cursor-pointer transition-colors"></span>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Hero;




import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      {/* Background overlay */}
      <div className="hero-overlay"></div>

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <span className="hero-eyebrow">EVERYTHING STRATEGIC ADVISORY</span>

          <h1 className="hero-title">
           Empowering IT Innovation <br /> with Expert Advisory
          </h1>

          <p className="hero-description">
            Comprehensive strategic advisory, M&A guidance,
            and data intelligence solutions <br /> designed to help
            businesses grow, scale, and maximize long-term value.
          </p>

          <div className="btn1">
            <div className="btn">
            <button className="hero-btn hero-btn2">USA Company Value Calculator</button> 
          </div>
          <div>
            <button className="hero-btn1 hero-btn">INDIAN Company Value Calculator</button> 
            
          </div>
          </div>

        </div>

        
      </div>
    </section>
  );
};

export default Hero;

