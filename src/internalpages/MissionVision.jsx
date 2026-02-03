
// import mv from "../assets/mv.png";
// import { FaBullseye, FaChartLine } from "react-icons/fa";
// import { HiOutlineEye } from "react-icons/hi2";



const MissionVision = () => {
  return (
    <section className="mv-section">
      <div className="mv-container">

        {/* LEFT IMAGE */}
        <div className="mv-image">
          {/* <img src={mv} alt="Imatrix Technologies Team" /> */}
        </div>

        {/* RIGHT CONTENT */}
        <div className="mv-content">

          {/* MISSION */}
          <div className="mv-block">
            {/* <div className="mv-icon">
             <FaBullseye />
            </div> */}

            <h2>Our Mission</h2>
            <p>
              To empower businesses through innovative technology solutions,
              strategic consulting, and reliable digital services that drive
              efficiency, growth, and long-term success. We are committed to
              delivering excellence through professionalism, integrity, and
              client-focused execution.
            </p>
          </div>

          <div className="mv-divider"></div>

          {/* VISION */}
          <div className="mv-block">
            {/* <div className="mv-icon">
                <HiOutlineEye />
            </div> */}
            <h2>Our Vision</h2>
            <p>
              To be a trusted global technology partner, recognized for
              innovation, scalability, and impactful digital transformation—
              helping organizations adapt, compete, and lead in an ever-evolving
              technological landscape.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
