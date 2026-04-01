import React from 'react';
import { FaMapMarkerAlt, FaDoorOpen, FaCalendarAlt, FaClock } from "react-icons/fa";

const BookingCard = ({ 
  booking, 
  getStatusBadge, 
  formatId, 
  formatDate, 
  onViewDetails, 
  canCancel, 
  onCancel 
}) => {
  return (
    <div className="card border-0 shadow-sm rounded-4 overflow-hidden hover-card bg-white">
      <div className="row g-0">
        <div className="col-md-3">
          <div className="position-relative h-100" style={{ minHeight: '180px' }}>
            <img 
              src={booking.roomId?.hotelId?.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"} 
              className="w-100 h-100 object-fit-cover"
              alt="Hotel"
            />
            <div className="position-absolute top-0 start-0 m-3">
              {getStatusBadge(booking.status)}
            </div>
          </div>
        </div>
        <div className="col-md-9 p-4">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h4 className="fw-bold text-dark mb-1">{booking.hotelName || booking.roomId?.hotelId?.name || "Luxury Stay"}</h4>
              <p className="text-muted small mb-0 d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> {booking.roomId?.hotelId?.location || "Premium Location"}
              </p>
            </div>
            <div className="text-end">
              <span className="text-muted xsmall d-block mb-1">BOOKING ID</span>
              <code className="fw-bold text-primary bg-primary bg-opacity-10 px-2 py-1 rounded">
                #{formatId(booking.bookingId || booking._id)}
              </code>
            </div>
          </div>

          <div className="row g-3 mb-4">
            <div className="col-sm-4">
              <div className="d-flex align-items-center gap-2">
                <div className="bg-light p-2 rounded-3"><FaDoorOpen className="text-muted" /></div>
                <div>
                  <small className="text-muted d-block">Room Type</small>
                  <span className="fw-bold small">{booking.roomType || booking.roomId?.type || "Standard"}</span>
                </div>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="d-flex align-items-center gap-2">
                <div className="bg-light p-2 rounded-3"><FaCalendarAlt className="text-muted" /></div>
                <div>
                  <small className="text-muted d-block">Check-in</small>
                  <span className="fw-bold small">{formatDate(booking.checkInDate)}</span>
                </div>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="d-flex align-items-center gap-2">
                <div className="bg-light p-2 rounded-3"><FaClock className="text-muted" /></div>
                <div>
                  <small className="text-muted d-block">Duration</small>
                  <span className="fw-bold small">{booking.numberOfRooms} Room(s)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center pt-3 border-top">
            <button onClick={() => onViewDetails(booking)} className="btn btn-primary rounded-pill px-4 btn-sm fw-bold">
              View Details
            </button>
            {canCancel && (
              <button onClick={() => onCancel(booking)} className="btn btn-link text-danger text-decoration-none btn-sm fw-bold">
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;