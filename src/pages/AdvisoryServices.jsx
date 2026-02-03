// import React from "react";

// const AdvisoryServices=()=>{
//     return(
//         <>
//         <section class="advisory-section">

//       {/* <!-- Overlay --> */}
//      <div class="advisory-overlay"></div>

//      <div class="advisory-container">

//       {/* <!-- HEADER --> */}
//     <header class="advisory-header">
//       <h1>Our Advisory Services</h1>
//       <p>
//         At Imatrix Technologies Inc., we offer comprehensive advisory services
//         designed to support your business through mergers, acquisitions, and
//         other strategic initiatives in the IT sector.
//       </p>
//     </header>

//     {/* <!-- SERVICES GRID --> */}
//     <div class="advisory-grid">

//       {/* <!-- FEATURED CARD --> */}
//       <article class="advisory-card featured">
//         <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop" alt="M & A Strategy Consulting" />
//         <h3>M & A Strategy Consulting</h3>
//         <button>Read More</button>
//       </article>

//       {/* <!-- CARD --> */}
//       <article class="advisory-card">
//         <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop" alt="Custom Financial Analysis" />
//         <h3>Custom Financial Analysis & Contract Margin Insights</h3>
//         <button>Read More</button>
//       </article>

//       {/* <!-- CARD --> */}
//       <article class="advisory-card">
//         <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop" alt="Due Diligence Support" />
//         <h3>Due Diligence Support</h3>
//         <button>Read More</button>
//       </article>

//       {/* <!-- CARD --> */}
//       <article class="advisory-card">
//         <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop" alt="Post Merger Advisory" />
//         <h3>Post-Merger Advisory</h3>
//         <button>Read More</button>
//       </article>

//     </div>

//     {/* <!-- CTA --> */}
//     <div class="advisory-cta">
//       <button class="view-all">
//         View All Services →
//       </button>
//     </div>

//   </div>

// </section>
//         </>
//     )
// }

// export default AdvisoryServices;









import React from "react";


const services = [
  {
    title: "M & A Strategy Consulting",
    
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
  {
    title: "Custom Financial Analysis & Contract Margin Insights",
   
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  },
  {
    title: "Due Diligence Support",
   
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    title: "Post-Merger Advisory",
   
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
  },
];

const AdvisoryServices = () => {
  return (
    <section className="advisory-section">
      <div className="advisory-container">

        {/* Heading */}
        <h2 className="advisory-title">Our Advisory Services</h2>

        <p className="advisory-description">
          At Imatrix Technologies Inc., we offer comprehensive advisory services
          designed to support your business through mergers, acquisitions and
          other strategic initiatives in the IT sector.
         
          Our team provides expert guidance based on your company’s unique goals and market dynamics.
        </p>

        {/* Carousel */}
        <div className="carousel-wrapper">

          {/* <button className="nav-arrow left">‹</button> */}

          <div className="card-row">
            {services.map((item, index) => (
              <div className="service-cards" key={index}>
                <div className="card-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <h3 className="card-title">{item.title}</h3>

              

                <button className="read-more">Read More</button>
              </div>
            ))}
          </div>

          {/* <button className="nav-arrow right">›</button> */}
        </div>

      </div>
    </section>
  );
};

export default AdvisoryServices;
