
// import about1 from "../assets/about1.png";

const  CloudServices = () => {
  return (
    <section className="property-section">
      <div className="property-container">

        {/* LEFT IMAGE */}
        <div className="property-image-wrapper">
          <div className="image-bg-ring">
            <img src="https://i0.wp.com/blogs.tspandcompany.in/wp-content/uploads/2023/09/Consulting.webp?resize=680%2C510&ssl=1" alt="Property Valuation" />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="property-content">
          <h2>M & A Strategy Consulting</h2>

          <p>
             We provide strategic advice to guide your company in assessing potential
              acquisition targets or merger opportunities. Our advisory helps you understand 
              the financial and operational implications, ensuring alignment with your long-term 
              business objectives.By focusing on market trends, competitive landscapes, and business goals,
               we help you identify the best strategic fit for your business.
          </p>

          
        </div>

      </div>



      {/* ===================================== */}
       <section className="property-section1">
        <div className="property-container1">
               <div className="property-content1">
                <h2>Custom Financial Analysis & Contract Margin Insights</h2>
      
                <p>
                    We offer in-depth analysis of resource margins, contract margins, 
                    and contract terms to help you assess the financial health of a potential
                     acquisition or merger target.
                   These insights ensure that you make informed decisions about the profitabilit
                   y and sustainability of any potential deal.
                </p>
      
                
              </div>
      
              {/* LEFT IMAGE */}
              <div className="property-image-wrapper1">
                <div className="image-bg-ring1">
                  <img src="https://thumbs.dreamstime.com/b/corporate-executive-analyzing-financial-data-business-development-realism-economy-graphs-320979686.jpg" alt="Property Valuation" />
                </div>
              </div>
      
             
             
      
            </div>
       </section>
      
    </section>
    
  );
};

export default CloudServices;
