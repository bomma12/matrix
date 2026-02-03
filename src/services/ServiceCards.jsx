// import about1 from "../assets/about1.png";

const ServiceCards = () => {
  return (
    <section className="services-section">
      <div className="services-container">

        {/* COLUMN 1 */}
        <div className="service-card">
          <img src="https://micropro.com/wp-content/uploads/2024/01/private-cloud.jpg" alt="Individual Coaching" />
          <h3>Cloud Services for Public & <br /> Private Sector</h3>

          <p>
           We design, implement, and manage secure cloud solutions 
           (AWS, Azure, GCP) tailored for government and enterprise clients.
           Our cloud services help reduce infrastructure costs, 
           improve scalability, and enhance service delivery.
          </p>

          

          <button>Get The Conversation Started</button>
        </div>

        {/* COLUMN 2 */}
        <div className="service-card">
          <img src="https://media.istockphoto.com/id/1196702694/photo/designers-drawing-website-ux-app-development.jpg?s=612x612&w=0&k=20&c=nMyBxZuA19Lfow_eiUpZ1UAgibB4VJgR6t_7_e-tyMc=" alt="Culture Change" />
          <h3>
            Custom Application Development
          </h3>

          <p>
            We develop scalable web and mobile applications using modern frameworks
             like React, Angular, Node.js, and .NET Core.
              Custom apps support digital transformation and 
              streamline operations across industries.
          </p>

          

          <button>Get The Conversation Started</button>
        </div>

        {/* COLUMN 3 */}
        <div className="service-card">
          <img src="https://www.opentext.com/assets/images/products-solutions/solution-industry-category/opentext-image-government-innovations-card-2-v2-416x234-en.png" alt="HR Consulting" />
          <h3>
           State Government IT Solutions
          </h3>

          <p>
            We deliver enterprise-grade solutions for government sectors, including case
             management systems, citizen portals, and cloud migration projects.
              We help government clients modernize legacy systems while maintaining
               compliance and security standards.
          </p>

          
          <button>Get The Conversation Started</button>
        </div>

      </div>
    </section>
  );
};

export default ServiceCards;
