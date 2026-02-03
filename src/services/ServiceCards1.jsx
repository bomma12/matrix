

// import about1 from "../assets/about1.png";

const ServiceCards1 = () => {
  return (
    <section className="services-section services-section1 ">
      <div className="services-container">

        {/* COLUMN 1 */}
        <div className="service-card service-card1">
          <img src="https://media.istockphoto.com/id/1472935236/photo/agile-development-methodology-adaptable-fast-flexible-effective-framework-task-sprint.jpg?s=612x612&w=0&k=20&c=V4Whzfor6v-3r-Q9rxC0fJgmHyrsEKe2nibYZP6jxjI=" alt="Individual Coaching" />
          <h3>Agile Product Delivery Teams</h3>

          <p>
           We offer cross-functional teams for full-cycle product development using agile methodologies.
            Our teams deliver faster, adapt quickly to change, and align closely with business goals.
          </p>

          

          <button>Get The Conversation Started</button>
        </div>

        {/* COLUMN 2 */}
        <div className="service-card service-card1">
          <img src="https://eitsoh.com/wp-content/uploads/2023/05/cyber-security-consulting-services-1024x493.png" alt="Culture Change" />
          <h3>
            Cybersecurity Consulting
          </h3>

          <p>
            We provide security assessments, risk audits, and incident 
            response planning to secure critical data and IT infrastructure.
            Proactive security consulting protects organizations from evolving threats and regulatory penalties.
          </p>

          

          <button>Get The Conversation Started</button>
        </div>

        {/* COLUMN 3 */}
        <div className="service-card service-card1">
          <img src="https://pixelplex.io/wp-content/uploads/2023/12/12-best-ai-for-data-analytics-tools-main.jpg" alt="HR Consulting" />
          <h3>
           AI & Data Analytics Solutions
          </h3>

          <p>
           We build predictive analytics models and dashboards that support smarter
            decisions and real-time visibility.
            Turning data into actionable intelligence accelerates innovation and improves business outcomes
          </p>

          
          <button>Get The Conversation Started</button>
        </div>

      </div>
    </section>
  );
};

export default ServiceCards1;
