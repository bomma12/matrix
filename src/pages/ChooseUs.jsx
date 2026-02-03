// import React from "react";


// const ChooseUs = () => {
//   return (
//     <section className="chooseus-section">
//       <div className="chooseus-container">

//         {/* Header */}
//         <div className="chooseus-header">
//           <h1>Why Choose Us</h1>

//           <p>
//             We specialize in IT-focused M&amp;A advisory, offering data-driven
//             insights tailored to your business goals.
//             <br />
//             Our independent, unbiased approach ensures clear, strategic guidance
//             you can trust.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="chooseus-cards">

//           {/* Card 1 */}
//           <div className="chooseus-card light">
//             <div className="icon">
//               <span className="icon-users"></span>
//             </div>
//             <h3>
//               Specialized Advisory in <br /> IT M&amp;A
//             </h3>
//             <span className="divider"></span>
//             <p>
//               We focus exclusively on advising businesses in the IT sector,
//               ensuring deep industry expertise and relevant strategic insights.
//             </p>
//           </div>

//           {/* Card 2 */}
//           <div className="chooseus-card dark">
//             <div className="icon">
//               <span className="icon-chart"></span>
//             </div>
//             <h3>Data-Driven Insights</h3>
//             <span className="divider"></span>
//             <p>
//               Our recommendations are grounded in key financial metrics and
//               market intelligence that directly impact informed decision-making.
//             </p>
//           </div>

//           {/* Card 3 */}
//           <div className="chooseus-card light">
//             <div className="icon">
//               <span className="icon-handshake"></span>
//             </div>
//             <h3>
//               Unbiased &amp; Independent <br /> Advice
//             </h3>
//             <span className="divider"></span>
//             <p>
//               We provide objective guidance free from certifications,
//               commissions, or affiliations — your interests always come first.
//             </p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default ChooseUs;



import React from "react";
import { HiOutlineChartBar } from "react-icons/hi";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { HiOutlineChip } from "react-icons/hi";



const ChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-container">

        {/* Top Content */}
        <div className="why-header">
          <h2 className="why-title">Our Technology Advantage</h2>

          <p className="why-description">
            We specialize in IT-focused M&amp;A advisory, offering data-driven
            insights tailored to your business goals.
            <br />
            Our independent, unbiased approach ensures clear, strategic guidance
            you can trust.
          </p>
        </div>

        {/* Cards */}
        <div className="why-grid">

          <div className="why-card why-card1">
            <div className="why-icon">
              <HiOutlineChip size={40} color="#09090bff" />
            </div>
            <h3>Specialized Advisory in IT M&amp;A</h3>
            <p>
              We focus exclusively on advising businesses in the IT sector.
            </p>
          </div>

          <div className="why-card why-card2">
            <div className="why-icon"><HiOutlineChartBar size={40} color="#121215ff" /></div>
            <h3>Data-Driven Insights</h3>
            <p>
              We provide actionable advice based on key financial metrics that
              impact your decision-making.
            </p>
          </div>

          <div className="why-card why-card3">
            <div className="why-icon ">
              <HiOutlineShieldCheck size={40} color="#080808e2" />
              </div>
            <h3>Unbiased &amp; Independent Advice</h3>
            <p>
              As an advisory firm, we provide objective recommendations without
              the influence of certification
               {/* or formal affiliations. */}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ChooseUs;

