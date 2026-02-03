import { HiOutlineLocationMarker } from "react-icons/hi";
import { HiLocationMarker } from "react-icons/hi";

const ListingCard = () => {
  return (
   <div className="gap2">

    <div className="listing-card2">
      {/* Header */}
      <div className="card-header2">
        <span className="status inactive2">INACTIVE</span>
        <span className="location2">
        <HiLocationMarker size={24} color="#1d4ed8" /> California, USA</span>
      </div>

      <div className="divider2"></div>

      {/* Content */}
      <h3 className="card-title2">
        IT consulting company based in the state of Califo...
      </h3>

      <p className="card-description2">
        The Sacramento, CA–based IT consulting company has a team of 22 consultants and 
        generates approximately $240 in gross margin per hour, with an expected volume of
         around 2,800 hours, although this is not guaranteed. The workforce is predominantly
          visa-based, with about 75% on H-1B visas and the remaining team members on other visa 
          categories. We closed 2,700 hours with zero months of guarantee.
      </p>

      <div className="divider2"></div>

      {/* CTA */}
      <button className="contact-btn2">Contact Seller</button>
    </div>


{/* ====================================2========================================= */}
      <div className="listing-card2">
      {/* Header */}
      <div className="card-header2">
        <span className="status inactive2">INACTIVE</span>
        <span className="location2"> <HiLocationMarker size={24} color="#1d4ed8" /> United States , New Jersey</span>
      </div>

      <div className="divider2"></div>

      {/* Content */}
      <h3 className="card-title2">
      New Jersey Company
      </h3>

      <p className="card-description2">
        The New Jersey–based consulting company generates about $270 in gross margin per billable
         hour and has a team of 30 consultants. The seller is requesting 3,500 billable hours with
          a 9-month guarantee period as part of the deal structure.The consultant workforce is
           predominantly visa-based, with approximately 70% on H-1B, 10% U.S. citizens, 10% on OPT, 
           and the remaining 10% on other visa categories, reflecting a talent pool that is diverse
            but largely immigration-dependent.


      </p>

      <div className="divider2"></div>

      {/* CTA */}
      <button className="contact-btn2">Contact Seller</button>
    </div>






    {/* ===========================================3============================================= */}
       <div className="listing-card2">
      {/* Header */}
      <div className="card-header2">
        <span className="status inactive2">INACTIVE</span>
        <span className="location2"> <HiLocationMarker size={24} color="#1d4ed8" />  United States , New Jersey , Virginia, New York</span>
      </div>

      <div className="divider2"></div>

      {/* Content */}
      <h3 className="card-title2">
        The Virginia, New York Company
      </h3>

      <p className="card-description2">
        The company operates across NJ, VA, and NY, focusing entirely on state government 
        projects, with most engagements structured as tollgate projects. It is supported by
         a global workforce of 200 consultants based in the USA, India, and Russia. The business
          generates approximately $3,200 in gross margin per hour and is expecting a sale value
           of around $18 million. This structure reflects a large, diversified delivery model
            aligned with high-value public sector engagements.
      </p>

      <div className="divider2"></div>

      {/* CTA */}
      <button className="contact-btn2">Contact Seller</button>
    </div>




{/* ==============================================4====================================== */}

    <div className="listing-card2">
      {/* Header */}
      <div className="card-header2">
        <span className="status inactive2">INACTIVE</span>
        <span className="location2"> <HiLocationMarker size={24} color="#1d4ed8" />  United States , Virginia</span>
      </div>

      <div className="divider2"></div>

      {/* Content */}
      <h3 className="card-title2">
      The Virginia Company

      </h3>

      <p className="card-description2">
        The VA-based IT consulting company has a team of 13 consultants and generates approximately $100 in gross margin per hour, with an expected volume of around 3,200 hours. The workforce is predominantly visa-based, with about 75% on H-1B and the remaining team members on other visa categories.

 
      </p>

      <div className="divider2"></div>

      {/* CTA */}
      <button className="contact-btn2">Contact Seller</button>
    </div>


</div>
  );
};

export default ListingCard;
