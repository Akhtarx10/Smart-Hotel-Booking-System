import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const HotelAmenities = ({ amenities = [] }) => {
  return (
    <section className="mb-5">
      <h4 className="fw-bold mb-4">What this place offers</h4>
      <div className="row g-3">
        {amenities.map((amenity, idx) => (
          <div key={idx} className="col-md-6">
            <div className="d-flex align-items-center gap-3 p-3 rounded-3 border bg-light bg-opacity-50">
              <FaCheckCircle className="text-success" />
              <span className="fw-medium">{amenity}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HotelAmenities;