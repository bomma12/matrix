




// import React from "react";
// import about1 from "../assets/about1.png";


// const AboutUs = () => {
//   return (
//     <section className="about-section" id="about">
//       <div className="about-container">

//         {/* LEFT CONTENT */}
//         <div className="about-content">
//           <p className="about-label">About Us</p>

//           <h2 className="about-title">
//             Welcome to Imatrix 
//             Technologies Inc.
//           </h2>

//           <p className="about-text">
//             At Imatrix Technologies Inc., we specialize in expert advisory so
//             business in advisory strategy to sector, IT sector, focusions, and
//             strategic partnerships. We offer mergers, acquisitions, based
//             critiones marg act margins, contract years, helping you contract
//             decisions.
//           </p>

//           <button className="about-btn">
//             <span className="btn-icon">→</span>
//             More About Us
//           </button>
//         </div>

//         {/* RIGHT IMAGE */}
//         <div className="about-image-wrapper">
//           <div className="about-image-box">
//             <img src={about1} alt="Imatrix Technologies Team" />
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default AboutUs;




import React from "react";
import about1 from "../assets/about1.png";
import about2 from "../assets/about2.png";


const AboutUs = () => {
  return (
    <section className="about-section">
      <div className="about-wrapper">

        {/* LEFT – TALL IMAGE */}
        <div className="about-col-image">
          <img src={about1} alt="Professional business team" />
        </div>

        {/* RIGHT – CONTENT */}
        <div className="about-col-right">

          <span className="about-eyebrow ">IMATRIX CONSULTING COMPANY</span>

          <h2 className="about-title">
          Delivering Intelligent Technology <br /> Consulting Solutions
          </h2>

          {/* IMAGE + TEXT SIDE BY SIDE */}
          <div className="about-media-row">
            <div className="about-small-image">
              <img src={about2} alt="High-tech boardroom meeting" />
            </div>

            <p className="about-text" >
              At Imatrix Technologies Inc., we specialize in providing expert advisory
               services to businesses in the IT sector, focusing on mergers, acquisitions,
                and strategic partnerships. We offer guidance based on critical business
                 metrics such as resource margins, contract margins, and contract years, 
                 helping you navigate complex business decisions.
                 Our team leverages years of experience in the IT industry to offer 
                  data-driven insights and strategic advice
                  ensuring that your business is 
                  well-positioned for growth, whether you are considering acquisition, merger, 
                  or other strategic moves.
            </p>
          </div>

          <button className="about-btn">
            <span>More About Us</span>
            <span className="arrow">→</span>
          </button>

        </div>

      </div>
    </section>
  );
};

export default AboutUs;
