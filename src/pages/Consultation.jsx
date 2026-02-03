import React from "react";
import consultation from "../assets/consultation.png"



const Consultation = () => {
  return (
    <section className="consultation-section">

  <div className="consultation-wrapper">

    {/* <!-- LEFT CONTENT -->  */}
    <div className="consultation-left">
      <h1>Request a Consultation</h1>

      <p>
        Schedule a consultation <strong>with our advisory specialists</strong>.
        Fill out the form and our experts will <strong>contact you</strong> to
        develop clear, actionable strategies for your growth and success.
      </p>

      <div className="image-card">
        <img src={consultation} alt="Consultation" />
      </div>
    </div>

    {/* <!-- RIGHT FORM CARD --> */}
    <div className="consultation-form">

      
        <div className="form-pill">Get Started</div>

      <p className="form-desc">
        Fill out the form below and our experts will reach out to you shortly.
      </p>

      <form>
        <input type="text" placeholder="Full Name *" />
        <input type="email" placeholder="Email ID *" />
        <input type="tel" placeholder="Mobile No." />
        <textarea placeholder="Message"></textarea>

        <button type="submit">Submit</button>
      </form>
      </div>
    </div>

  

</section>
  );
};

export default Consultation;



