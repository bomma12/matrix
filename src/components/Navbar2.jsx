// import React, { useEffect, useRef } from "react";
// import { ChevronDown } from "lucide-react";
// import Navbarr from "../assets/Navbarr.png";
// import { Link } from "react-router-dom";

// const Navbar2 = ({ onHeightChange }) => {
//   const navRef = useRef(null);

//   useEffect(() => {
//     if (navRef.current && onHeightChange) {
//       onHeightChange(navRef.current.offsetHeight);
//     }
//   }, [onHeightChange]);

//   return (
//     <nav ref={navRef} className="main-navbar-wrapper">
//       <div className="main-navbar">

//         {/* Logo */}
//         <div className="nav-logo">
//           <img src={Navbarr} alt="Logo" />
//         </div>

//         {/* Menu */}
//         <ul className="nav-menu">

//           <li>
//              <Link to="/">Home</Link>
//           </li>

//           <li>
//                 <Link to="/about-us">About Us</Link>

//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li className="relative group">
//             <a href="#" className="flex items-center gap-1">
//               Our Services <ChevronDown size={14} />
//             </a>

//             {/* Dropdown */}
//             <div className="absolute top-full left-0 mt-3 z-50 
//                   invisible opacity-0 
//                   group-hover:visible group-hover:opacity-100
//                   transition-all duration-300 delay-150">
//             <div className="bg-white text-white border border-white/10 rounded-lg p-2 w-48 shadow-2xl">
      
//             <div className="p-2  text-black rounded-md hover:bg-white/10 cursor-pointer transition font">
//                <Link to="/it-consulting">IT Consulting</Link>
//             </div>

//             <div className="p-2 rounded-md hover:bg-white/10 cursor-pointer transition font">
               
//                <Link to="/cloud-solution">  Cloud Solutions</Link>

//              </div>

//              </div>
//              </div>
//           </li>

//           <li><a href="#">Listing Companies</a></li>

//           <li><a href="#">Contact Us</a></li>

//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar2;



// import React, { useEffect, useRef, useState } from "react";
// import { ChevronDown } from "lucide-react";
// import Navbarr2 from "../assets/Navbarr2.png";
// import { Link } from "react-router-dom";

// const Navbar2 = ({ onHeightChange }) => {
//   const navRef = useRef(null);
//   const [scrolled, setScrolled] = useState(false);

//   // Get navbar height
//   useEffect(() => {
//     if (navRef.current && onHeightChange) {
//       onHeightChange(navRef.current.offsetHeight);
//     }
//   }, [onHeightChange]);

//   // Scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 10);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav ref={navRef} className="main-navbar-wrapper">
//       <div className={`main-navbar ${scrolled ? "scrolled" : ""}`}>

//         {/* Logo */}
//         <div className="nav-logo">
//           <img src={Navbarr2} alt="Logo" />
//         </div>

//         {/* Menu */}
//         <ul className="nav-menu">
//           <li><Link to="/">Home</Link></li>

//           <li><Link to="/about-us">About Us</Link></li>

//           {/* SERVICES DROPDOWN */}
//           <li className="relative group">
//             <a href="#" className="flex items-center gap-1">
//               Our Services <ChevronDown size={14} />
//             </a>

//             <div className="absolute top-full left-0 mt-3 z-50 
                   
//                    group-hover:visible group-hover:opacity-100
//                    transition-all duration-300 delay-150" >

//               <div className="bg-black text-white border border-white/10 rounded-lg p-2 w-48 shadow-2xl">

//                 <Link to="/it-consulting" className="block p-2 rounded hover:bg-gray-100">
//                   IT Consulting
//                 </Link>

//                 <Link to="/cloud-solution" className="block p-2 rounded hover:bg-gray-100">
//                   Cloud Solutions
//                 </Link>

//               </div>
//             </div>
//           </li>

//           <li><a href="#">Listing Companies</a></li>
//           <li><a href="#">Contact Us</a></li>
//         </ul>

//       </div>
//     </nav>
//   );
// };

// export default Navbar2;








import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import Navbarr2 from "../assets/Navbarr2.png";
// import log from "../assets/log.png";

import { Link } from "react-router-dom";

const Navbar2 = ({ onHeightChange }) => {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  // Get navbar height
  useEffect(() => {
    if (navRef.current && onHeightChange) {
      onHeightChange(navRef.current.offsetHeight);
    }
  }, [onHeightChange]);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav ref={navRef} className="main-navbar-wrapper">
      <div className={`main-navbar ${scrolled ? "scrolled" : ""}`}>

        {/* Logo */}
        <div className="nav-logo">
          {/* <img src={log} alt="Logo" /> */}
          <img src={Navbarr2} alt="Logo" />

        </div>

        {/* Menu */}
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about-us">About Us</Link></li>

          {/* SERVICES DROPDOWN */}
          <li className="has-dropdown">
            <span className="nav-link">
              Our Services <ChevronDown size={14} />
            </span>

            <div className="dropdown">
              <Link to="/it-consulting">IT Consulting</Link>
              <Link to="/cloud-solution">Cloud Solutions</Link>
            </div>
          </li>

          <li>
              <Link to="/Listing">Listing Compinies</Link>
              
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar2;
