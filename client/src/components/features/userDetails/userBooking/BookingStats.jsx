import React from 'react';
import { FaCalendarAlt, FaHistory } from "react-icons/fa";

const BookingStats = ({ stats }) => {
  return (
    <div className="row g-3 mb-4">
      <div className="col-md-6">
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-primary text-white h-100">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="opacity-75 mb-1">Upcoming Trips</h6>
              <h2 className="fw-bold mb-0">{stats.upcoming}</h2>
            </div>
            <FaCalendarAlt size={40} className="opacity-25" />
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="text-muted mb-1">Total Reservations</h6>
              <h2 className="fw-bold mb-0 text-dark">{stats.total}</h2>
            </div>
            <FaHistory size={40} className="text-light" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingStats;