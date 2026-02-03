// import React from "react";

// const Services=()=>{
//     return(
//         <>
//           <section class="services-alt">

//   <div class="services-alt-container">

//     {/* <!-- LEFT CONTENT --> */}
//     <div class="services-alt-left">
//       <h1>
//         <span class="orange">Services We Provide</span>
//         {/* <span class="teal">We Provide</span> */}
//       </h1>

//       <h2>IT Consulting & Development Services</h2>

//       <p>
//         We deliver scalable, secure, and future-ready IT solutions
//         designed to accelerate digital transformation across industries.
//       </p>

//       <ul class="services-highlights">
//         <li>Enterprise-grade IT solutions</li>
//         <li>Public & private sector expertise</li>
//         <li>Secure, scalable & agile delivery</li>
//       </ul>
//     </div>

//     {/* <!-- RIGHT SERVICES --> */}
//     <div class="services-alt-right">

//       <div class="service-box">
//         <h3>Cloud Services</h3>
//         <p>Public & private cloud solutions with secure, scalable architecture.</p>
//       </div>

//       <div class="service-box">
//         <h3>Application Development</h3>
//         <p>Custom enterprise web & mobile applications.</p>
//       </div>

//       <div class="service-box">
//         <h3>Agile Delivery</h3>
//         <p>High-performing agile teams for rapid delivery.</p>
//       </div>

//       <div class="service-box">
//         <h3>Cybersecurity & AI</h3>
//         <p>Advanced security, analytics, and AI-driven solutions.</p>
//       </div>

//       <div class="service-box">
//         <h3>Government IT Services</h3>
//         <p>Digital solutions tailored for public sector organizations.</p>
//       </div>

//     </div>

//   </div>

// </section>

//         </>
//     )
// }

// export default Services;






// import React from "react";


// import ser4 from "../assets/ser4.png";

// import ser3 from "../assets/ser3.png";


// const Services = () => {
//   return (
//     <section className="consulting-section">
//       <div className="consulting-container">

//         {/* LEFT CONTENT */}
//         <div className="consulting-left">
//           <div className="brand-logo">Services We Provide</div>

//           <h1 className="consulting-title">
//              Development Services & IT Consulting
//           </h1>

//           <ul className="feature-list">
//             <li><span></span> Cloud Services for Public & Private Sector</li>
//             <li><span></span> Custom Application Development</li>
//             <li><span></span> Agile Product Delivery Teams</li>
//             <li><span></span> State Government IT Solutions</li>
//             <li><span></span> Cybersecurity Consulting</li>
//             <li><span></span> AI & Data Analytics Solutions</li>
//           </ul>
//         </div>
            
//            <div className="visual-stack">
//                 <div className="dotted-ui"></div>

//                 <div className="visual-card card-top">
//                   <img src={ser3} alt="IT Consulting Collaboration" />
//                 </div>

//                 <div className="visual-card card-bottom">
//                   <img src={ser4} alt="Development Team Discussion" />
//                 </div>
//             </div>
            
//       </div>

//   </section>
//   );
// };

// export default Services;




import React, { useState } from "react";
import ser4 from "../assets/ser4.png";
import ser3 from "../assets/ser3.png";
import { HiOutlineUsers } from "react-icons/hi";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { HiOutlineChartSquareBar } from "react-icons/hi";
import { HiOutlineCode } from "react-icons/hi";
import { HiOutlineCloud } from "react-icons/hi";

const servicesData = [
  {
    title: "Cloud Services for Public & Private Sector",
    description:
      "Leverage the power of cloud computing and seamlessly migrate your infrastructure for enhanced scalability, cost efficiency, and agility in your operations.",
    icon:  HiOutlineCloud,
  },
  {
    title: "Custom Application Development",
    description:
      "End-to-end project planning, execution, and delivery using agile and traditional methodologies.",
    icon:  HiOutlineCode,
  },
  {
    title: "Agile Product Delivery Teams",
    description:
      "Optimize infrastructure with virtualization solutions to improve efficiency and reduce costs.",
    icon:  HiOutlineUsers,
  },
  {
    title: "Cybersecurity Consulting",
    description:
      "Transform raw data into actionable insights using advanced analytics and reporting tools.",
    icon: HiOutlineShieldCheck,
  },
   {
    title: "AI & Data Analytics Solutions",
    description:
      "Transform raw data into actionable insights using advanced analytics and reporting tools.",
    icon: HiOutlineChartSquareBar,
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="consulting-section">
      <div className="consulting-container">

        {/* LEFT CONTENT */}
        <div className="consulting-left">
          <div className="brand-logo">Services We Provide</div>

          <h1 className="consulting-title">
            Development Services & IT Consulting
          </h1>

          {/* ACCORDION */}
          <div className="services-accordion">
            {servicesData.map((item, index) => (
              <div
                key={index}
                className={`accordion-item ${
                  activeIndex === index ? "active" : ""
                }`}
                // onClick={() => setActiveIndex(index)}
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                   }
                >
                <div className="accordion-header">
                  <div className="accordion-left">
                    {/* <span className="accordion-icon">{item.icon}</span> */}
                    <span className="accordion-icon">
                        {typeof item.icon === "string" ? (item.icon) : (<item.icon size={22} color="#4b4cf0" /> )}
                    </span>
                    <h4>{item.title}</h4>
                  </div>
                  <span className="accordion-arrow">
                    {activeIndex === index ? "▲" : "▼"}
                  </span>
                </div>

                {activeIndex === index && (
                  <p className="accordion-content">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="visual-stack">
          <div className="dotted-ui"></div>

          <div className="visual-card card-top">
            <img src={ser3} alt="IT Consulting Collaboration" />
          </div>

          <div className="visual-card card-bottom">
            <img src={ser4} alt="Development Team Discussion" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

