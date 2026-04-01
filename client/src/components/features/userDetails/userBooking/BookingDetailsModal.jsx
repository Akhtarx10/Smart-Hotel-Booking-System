import React from 'react';
import { FaHotel, FaDoorOpen, FaCalendarAlt, FaUser, FaPhone, FaEnvelope, FaExclamationTriangle, FaTimesCircle } from "react-icons/fa";

const BookingDetailsModal = ({ 
  show, 
  onClose, 
  loading, 
  details, 
  formatId, 
  formatDate, 
  formatCurrency, 
  getStatusBadge, 
  calculatePrice,
  onCancelClick
}) => {
  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
              <div className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary">
                <FaHotel size={18} />
              </div>
              Booking Details
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : details ? (
              <div className="animate__animated animate__fadeIn">
                <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded-3">
                  <div>
                    <span className="text-muted small d-block mb-1">BOOKING ID</span>
                    <code className="fw-bold text-primary fs-5">#{formatId(details.bookingId || details._id)}</code>
                  </div>
                  <div className="text-end">
                    <span className="text-muted small d-block mb-1">STATUS</span>
                    {getStatusBadge(details.status)}
                  </div>
                </div>

                <div className="row g-4">
                  <div className="col-md-6">
                    <h6 className="fw-bold text-uppercase small text-muted mb-3">Property & Room</h6>
                    <div className="d-flex align-items-start gap-3 mb-3">
                      <div className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary"><FaHotel /></div>
                      <div>
                        <div className="fw-bold">{details.hotel?.name || 'N/A'}</div>
                        <div className="small text-muted">{details.hotel?.location || 'N/A'}</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-3">
                      <div className="bg-info bg-opacity-10 p-2 rounded-3 text-info"><FaDoorOpen /></div>
                      <div>
                        <div className="fw-bold">{details.room?.type || 'N/A'}</div>
                        <div className="small text-muted">{details.numberOfRooms} Room(s)</div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h6 className="fw-bold text-uppercase small text-muted mb-3">Stay Dates</h6>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="bg-success bg-opacity-10 p-2 rounded-3 text-success"><FaCalendarAlt /></div>
                      <div>
                        <div className="small text-muted">Check-in</div>
                        <div className="fw-bold">{formatDate(details.checkInDate)}</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-danger bg-opacity-10 p-2 rounded-3 text-danger"><FaCalendarAlt /></div>
                      <div>
                        <div className="small text-muted">Check-out</div>
                        <div className="fw-bold">{formatDate(details.checkOutDate)}</div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h6 className="fw-bold text-uppercase small text-muted mb-3">Guest Details</h6>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <FaUser className="text-muted" size={14} />
                      <span className="small">{details.user?.name || 'N/A'}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <FaPhone className="text-muted" size={14} />
                      <span className="small">{details.user?.phone || 'N/A'}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <FaEnvelope className="text-muted" size={14} />
                      <span className="small text-break">{details.user?.email || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h6 className="fw-bold text-uppercase small text-muted mb-3">Payment Summary</h6>
                    <div className="bg-light p-3 rounded-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Base Price:</span>
                        <span>{formatCurrency((details.room?.price || details.room?.Price || 0) * details.totalNights * details.numberOfRooms)}</span>
                      </div>
                      {details.extrasAmount > 0 && (
                        <div className="d-flex justify-content-between small mb-1 text-info">
                          <span>Extras:</span>
                          <span>+{formatCurrency(details.extrasAmount)}</span>
                        </div>
                      )}
                      {details.redemptionDiscountAmount > 0 && (
                        <div className="d-flex justify-content-between small mb-1 text-success">
                          <span>Redemption:</span>
                          <span>-{formatCurrency(details.redemptionDiscountAmount)}</span>
                        </div>
                      )}
                      <hr className="my-2" />
                      <div className="d-flex justify-content-between fw-bold text-primary">
                        <span>Total Paid:</span>
                        <span>{formatCurrency(calculatePrice(details))}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {details.canCancel === false && details.status?.toLowerCase() !== 'cancelled' && (
                  <div className="mt-4">
                    <div className="alert alert-warning border-0 small mb-0 d-flex align-items-center gap-2">
                      <FaExclamationTriangle />
                      This booking is within the 24-hour check-in window and cannot be cancelled online.
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-5">
                <FaExclamationTriangle className="text-warning mb-3" size={40} />
                <p className="text-muted">Unable to load booking details.</p>
              </div>
            )}
          </div>
          <div className="modal-footer border-0 pt-0">
            <button type="button" className="btn btn-light rounded-pill px-4" onClick={onClose}>Close</button>
            {details?.canCancel && details.status?.toLowerCase() !== 'cancelled' && (
              <button type="button" className="btn btn-danger rounded-pill px-4" onClick={onCancelClick}>
                <FaTimesCircle className="me-2" /> Cancel Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsModal;