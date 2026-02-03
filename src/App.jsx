





// import React from "react";
// import Navbar from "./components/Navbar";
// import Navbar2 from "./components/Navbar2";
// import Hero from "./pages/Hero";
// import AboutUs from "./pages/Aboutus";
// import ChooseUs from "./pages/ChooseUs";
// import Services from "./pages/Services";
// import AdvisoryServices from "./pages/AdvisoryServices";
// import Consultation from "./pages/Consultation";
// import Footer from "./pages/Footer";



// const App = () => {
//   return (
//     <div >
//       <Navbar />
//       <Navbar2/>
//       <Hero/>
//       <AboutUs/>
//       <ChooseUs/>
//       <Services/>
//       <AdvisoryServices/>
//       <Consultation/>
//       <Footer/>
     
  
    
//     </div>
//   );
// };

// export default App;










// import React from "react";

// import Navbar from "./components/Navbar";
// import Navbar2 from "./components/Navbar2";

// import Hero from "./pages/Hero";

// import ChooseUs from "./pages/ChooseUs";
// import Services from "./pages/Services";
// import AdvisoryServices from "./pages/AdvisoryServices";
// import Consultation from "./pages/Consultation";
// import Footer from "./pages/Footer";

// import { Routes, Route } from "react-router-dom";
// import AboutUs from "./pages/Aboutus";
// import About from "./internalpages/About";


// const App = () => {
//   return (
//     <>
//       {/* Always visible */}
//       <Navbar />
//       <Navbar2 />


//       <Hero />
//       <AboutUs/>
//       <ChooseUs />
//       <Services />
//       <AdvisoryServices />
//       <Consultation />
     
     
//       <Footer />


//       <Routes>
//         <Route path="/about-us" element={<About/>} />
//       </Routes> 
//     </>
//   );
// };

// export default App;

import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Navbar2 from "./components/Navbar2";

import Hero from "./pages/Hero";
import ChooseUs from "./pages/ChooseUs";
import Services from "./pages/Services";
import AdvisoryServices from "./pages/AdvisoryServices";
import Consultation from "./pages/Consultation";
import Footer from "./pages/Footer";
import About from "./internalpages/About";
import WhoWeAre from "./internalpages/WhoWeAre";
import MissionVision from "./internalpages/MissionVision";
import Consulting from "./services/Consulting";
import ServiceCards from "./services/ServiceCards";
import ServiceCards1 from "./services/ServiceCards1";
import CloudSolutions from "./services/CloudSolutions";
import CloudServices from "./services/CloudServices";
import CloudServices1 from "./services/CloudServices1";
import ListingCard from "./companylisting/ListingCards";
import CompanyListing from "./companylisting/CompanyListing";
import AboutUs from "./pages/Aboutus";
import ContactPage from "./contactpages/ContactPage";
import ContactBg from "./contactpages/ContactBg";




const App = () => {
  return (
    <>
    
      <Navbar />
      <Navbar2 />

      {/* 🔹 Page Routing */}
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <AboutUs/>
              <ChooseUs />
              <Services />
              <AdvisoryServices />
              <Consultation />
              <Footer />
            </>
          }
        />

        {/* ABOUT PAGE */}
        <Route
          path="/about-us"
          element={
            <>
             <About/>
             <WhoWeAre/>
             <MissionVision/>
              <Footer />
            </>
          }
        />
        <Route
          path="/it-consulting"
          element={
            <>
            <Consulting/>
             <ServiceCards1/>
                <ServiceCards/>
              <Footer />
            </>
          }
        />
         <Route
          path="/cloud-solution"
          element={
            <>
            <CloudSolutions/>
            <CloudServices/>
            <CloudServices1/>
             <Footer/>
            </>
          }
        />

        <Route
          path="/Listing"
          element={
            <>
            <CompanyListing/>
             <ListingCard/>
             {/* <Footer/> */}
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
            <ContactBg/>
            <ContactPage/>
            </>
          }
        />

      </Routes>
    </>
  );
};

export default App;


