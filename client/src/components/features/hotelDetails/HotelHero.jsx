import React from "react";
import { FaMapMarkerAlt, FaStar, FaShareAlt, FaHeart, FaAward } from "react-icons/fa";

const HotelHero = ({ hotel, handleShareProperty }) => {
  return (
    <section className="position-relative mb-5" style={{ height: "60vh", minHeight: "400px" }}>
      <img 
        src={hotel.image} 
        alt={hotel.name} 
        className="w-100 h-100 object-fit-cover"
      />
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)" }}></div>
      
      <div className="position-absolute bottom-0 start-0 w-100 p-4 p-md-5 text-white">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="badge bg-primary px-3 py-2 rounded-pill shadow-sm">
              <FaAward className="me-1" /> {hotel.tag || "Top Rated"}
            </span>
            <div className="d-flex text-warning">
              {[...Array(5)].map((_, i) => (
                <FaStar 
                  key={i} 
                  size={14} 
                  className={i < (hotel.rating > 0 ? (hotel.stars || 4) : 0) ? "" : "opacity-25"} 
                />
              ))}
            </div>
          </div>
          <h1 className="display-4 fw-bold mb-2">{hotel.name}</h1>
          <p className="fs-5 mb-0 d-flex align-items-center gap-2 opacity-90">
            <FaMapMarkerAlt /> {hotel.location}
          </p>
        </div>
      </div>

      <div className="position-absolute top-0 end-0 p-4 d-flex gap-2">
        <button onClick={handleShareProperty} className="btn btn-white btn-sm rounded-circle shadow-sm p-0 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px", backgroundColor: "white" }}>
          <FaShareAlt />
        </button>
        <button className="btn btn-white btn-sm rounded-circle shadow-sm p-0 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px", backgroundColor: "white" }}>
          <FaHeart className="text-danger" />
        </button>
      </div>
    </section>
  );
};

export default HotelHero;