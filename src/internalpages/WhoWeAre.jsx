
import whowe from "../assets/whowe.png";

const WhoWeAre = () => {
  return (
    <section className="who-section">
      <div className="who-container">

        {/* LEFT CONTENT */}
        <div className="who-left">
          <h2>Who We Are</h2>

          <p>
            Imatrix Technologies Inc. is a trusted advisory firm offering expert 
            guidance to businesses in the IT sector.

            Our team consists of seasoned professionals with deep knowledge of the industry,
             helping companies navigate the complexities of mergers, acquisitions, and strategic decisions.

            While we are not certified, we pride ourselves on delivering well-researched, strategic advice that
             is rooted in real-world experience and data analysis.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="who-right">
          <img src={whowe} alt="Imatrix Technologies Team" />
        </div>
      </div>

      {/* STATS BAR */}
      <div className="who-stats">
        <div className="stat">
          <h3>24/7</h3>
          <span>Service Availability</span>
        </div>

        <div className="stat">
          <h3>300+</h3>
          <span>Specialized Care</span>
        </div>

        <div className="stat">
          <h3>15</h3>
          <span>Years of Experience</span>
        </div>

        <div className="stat">
          <h3>15</h3>
          <span>Years of Experience</span>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
