import React from "react";

import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineClock,
} from "react-icons/hi";

const ContactPage = () => {
  return (
    <section className="contact-section">
      <div className="contact-wrapper">

        {/* LEFT INFO PANEL */}
        <div className="contact-info">
          <h2 className="info-title">Get In Touch With Us Now!</h2>

          <div className="info-grid">

            <div className="info-box">
              <HiOutlinePhone className="info-icon" />
              <h4>Phone Number</h4>
              <p>+91 80004 36640</p>
            </div>

            <div className="info-box">
              <HiOutlineMail className="info-icon" />
              <h4>Email</h4>
              <p>info@expertwebdesigning.com</p>
              <p>sales@expertwebdesigning.com</p>
            </div>

            <div className="info-box">
              <HiOutlineLocationMarker className="info-icon" />
              <h4>Location</h4>
              <p>
                518, Shivalik Plaza,<br />
                Amar Javan Circle,<br />
                Ahmedabad, Gujarat – 382350
              </p>
            </div>

            <div className="info-box">
              <HiOutlineClock className="info-icon" />
              <h4>Working Hours</h4>
              <p>Monday to Saturday</p>
              <p>09:00 AM – 06:00 PM</p>
            </div>

          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="contact-form">
          <h2 className="form-title">Contact Us</h2>

          <form>
            <div className="form-row">
              <input type="text" placeholder="First Name *" />
              <input type="text" placeholder="Last Name" />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Mobile No *" />
              <input type="email" placeholder="Email ID *" />
            </div>

            <textarea placeholder="Message" rows="5"></textarea>

            <input type="text" placeholder="Please type the characters *" />

            <p className="captcha-text">
              This helps us prevent spam, thank you.
            </p>

            <button type="submit">Submit ➤</button>
          </form>
        </div>

      </div>
    </section>
  );
};



export default ContactPage;