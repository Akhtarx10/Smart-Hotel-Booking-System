import React from "react";
import { FaStar, FaShieldAlt } from "react-icons/fa";

const BookingSidebar = ({ hotel, handleQuickBook, role,  }) => {
  return (
    <div className="card border-0 shadow-lg rounded-4 sticky-top overflow-hidden" style={{ top: "100px", zIndex: 10 }}>
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="h3 fw-bold mb-0">₹{hotel.minPrice?.toLocaleString() || "3,500"}</span>
            <span className="text-muted ms-1">/ night</span>
          </div>
          <div className="text-end">
            <div className="fw-bold small">
              {hotel.rating > 0 ? (
                <>{hotel.rating} <FaStar className="text-warning mb-1" /></>
              ) : (
                "No ratings yet"
              )}
            </div>
            <div className="text-muted xsmall text-decoration-underline">{hotel.reviewsCount || 0} reviews</div>
          </div>
        </div>

        <button 
          onClick={handleQuickBook} 
          className="btn btn-primary w-100 py-3 fw-bold rounded-3 mb-3 shadow-sm"
          disabled={role !== 'guest'}
        >
          {role !== 'guest' ? 'Booking Restricted' : 'Check Availability'}
        </button>
        
        <p className="text-center text-muted small mb-4">You won't be charged yet</p>

        <div className="bg-light rounded-3 p-3 mb-0">
          <div className="d-flex align-items-center gap-2 text-dark small fw-bold mb-2">
            <FaShieldAlt className="text-success" /> Best Price Guarantee
          </div>
          <p className="text-muted xsmall mb-0">Find a lower price elsewhere and we'll match it plus give you 500 loyalty points.</p>
        </div>
      </div>
    </div>
  );
};

export default BookingSidebar;