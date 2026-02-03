import React from "react";
// import aboutbg3 from "../assets/aboutbg3.jpg"


const About = () => {
  return (
    <section className="about-hero-section">
      <div className="about-hero-container">

        {/* IMAGE */}
        <div className="about-hero-image">
          {/* <img src={aboutbg3} alt="Imatrix Technologies" /> */}
        </div>

        {/* FLOATING CARD */}
        <div className="about-hero-card">
          <h1>About Us</h1>
          <p className="breadcrumb">
            <a href="">Home</a> <span>/</span><a href=""> About Us</a>
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
