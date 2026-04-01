import React from 'react';
import { FaExclamationTriangle, FaSpinner, FaTimesCircle } from "react-icons/fa";

const CancelBookingModal = ({ show, onClose, loading, booking, onConfirm, formatDate }) => {
  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title">
              <FaExclamationTriangle className="me-2" />
              Confirm Cancellation
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>Are you sure you want to cancel this booking?</p>
            <div className="bg-light p-3 rounded-3">
              <p className="mb-1"><strong>Hotel:</strong> {booking?.hotelName || booking?.hotel}</p>
              <p className="mb-1"><strong>Check-in:</strong> {formatDate(booking?.checkInDate)}</p>
              <p className="mb-0"><strong>Check-out:</strong> {formatDate(booking?.checkOutDate)}</p>
            </div>
            <div className="alert alert-warning mt-3 mb-0">
              <FaExclamationTriangle className="me-2" />
              Cancellations must be made at least 1 day before check-in date.
            </div>
          </div>
          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
              disabled={loading}
            >
              No, Keep Booking
            </button>
            <button 
              type="button" 
              className="btn btn-danger"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? (
                <><FaSpinner className="me-2 spin" /> Cancelling...</>
              ) : (
                <><FaTimesCircle className="me-2" /> Yes, Cancel Booking</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelBookingModal;