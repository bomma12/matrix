

// import React, { useState, useEffect, useRef } from "react";
// import { Mail, Phone, ChevronDown, Menu, X } from "lucide-react";

// const Navbar = ({ onHeightChange }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const navRef = useRef(null);

//   // Measure navbar height
//   useEffect(() => {
//     if (navRef.current && onHeightChange) {
//       onHeightChange(navRef.current.offsetHeight);
//     }
//   }, [onHeightChange]);

//   return (
//     <nav
//       ref={navRef}
//       className="fixed top-0 left-0 w-full z-50 bg-transparent"
//     >
//       {/* --- Top Contact Bar --- */}
//       <div className="bg-blue-500 text-white/80 py-2 px-6 hidden md:flex justify-between items-center text-sm border-b border-white/5">
//         <div className="flex gap-6">
//           <a href="mailto:hr@imtxtech.com" className="flex items-center gap-2">
//             <Mail size={14} />
//             hr@imtxtech.com
//           </a>
//           <a href="tel:+9165473489" className="flex items-center gap-2">
//             <Phone size={14} />
//             +91 65473489
//           </a>
//         </div>

//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider">
//           Company Value Calculator
//         </button>
//       </div>

//       {/* --- Main Navigation Bar --- */}
//       <div className="bg-slate-900 text-white border-b border-white/10 px-8 py-4">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           {/* Logo */}
//           <div className="flex flex-col cursor-pointer">
//             <span className="text-2xl font-black tracking-tight">IMATRIX</span>
//             <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-bold">
//               Technologies Inc.
//             </span>
//           </div>

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
//             <li className="text-blue-400 relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-400">
//               Home
//             </li>
//             <li className="hover:text-blue-400 cursor-pointer"><a href="#about">AboutUs</a></li>

//             <li className="group flex items-center gap-1 cursor-pointer">
//               Our Services
//               <ChevronDown size={14} className="group-hover:rotate-180 transition" />
//               <div className="absolute hidden group-hover:block top-full pt-4 w-48">
//                 <div className="bg-slate-900 border border-white/10 rounded-lg p-2">
//                   <div className="p-2 hover:bg-blue-600 rounded-md">IT Consulting</div>
//                   <div className="p-2 hover:bg-blue-600 rounded-md">Cloud Solutions</div>
//                 </div>
//               </div>
//             </li>

//             <li className="hover:text-blue-400 cursor-pointer">Listing Companies</li>
//             <li className="hover:text-blue-400 cursor-pointer">Contact Us</li>
//           </ul>

//           {/* Mobile Toggle */}
//           <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-slate-900 h-screen p-6 flex flex-col gap-6 text-xl text-white">
//           <a className="border-b border-white/10 pb-2">Home</a>
//           <a className="border-b border-white/10 pb-2">About Us</a>
//           <a className="border-b border-white/10 pb-2">Services</a>
//           <a className="border-b border-white/10 pb-2">Contact</a>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




import React, { useEffect, useRef } from "react";
import { Mail, Phone } from "lucide-react";


const Navbar = ({ onHeightChange }) => {
  const navRef = useRef(null);

  useEffect(() => {
    if (navRef.current && onHeightChange) {
      onHeightChange(navRef.current.offsetHeight);
    }
  }, [onHeightChange]);

  return (
    <nav ref={navRef} className="top-navbar">
      <div className="top-bar">
        <div className="top-left">
          <a href="mailto:hr@imtxtech.com" className="top-link">
            <Mail size={14} />
            hr@imtxtech.com
          </a>

          <a href="tel:+9165473489" className="top-link">
            <Phone size={14} />
            +1 (916) 547-3489
          </a>
        </div>

        <button className="top-btn">
          Company Value Calculator
        </button>
      </div>
    </nav>

      


    







  );
};

export default Navbar;

