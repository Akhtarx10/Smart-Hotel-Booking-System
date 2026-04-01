import React from 'react';

const BookingSummarySidebar = ({ hotel, room, bookingSummary, priceCalculation, redemptionPointsUsed }) => {
  return (
    <div className="card border-0 shadow-lg rounded-4 position-sticky" style={{ top: '100px' }}>
      <div className="card-body">
        <h5 className="fw-bold mb-3">Booking Summary</h5>
        {hotel && <p className="mb-2"><strong>{hotel.name}</strong></p>}
        {room && <p className="text-muted mb-3">{room.type}</p>}
        <hr />
        <div className="d-flex justify-content-between mb-2">
          <span className="small text-muted">₹{(room?.price ?? room?.Price ?? 0).toLocaleString()} x {bookingSummary?.nights || 1} nights x {priceCalculation.numberOfRooms || 1} rooms:</span>
          <span className="fw-bold">₹{priceCalculation.base.toLocaleString()}</span>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <span className="small text-muted">Tax (12%):</span>
          <span className="fw-bold">₹{priceCalculation.tax.toLocaleString()}</span>
        </div>
        {priceCalculation.extrasTotal > 0 && (
          <div className="d-flex justify-content-between mb-3 text-info">
            <span className="small">Add-ons & Extras:</span>
            <span className="fw-bold">+₹{priceCalculation.extrasTotal.toLocaleString()}</span>
          </div>
        )}
        {redemptionPointsUsed > 0 && (
          <div className="d-flex justify-content-between mb-3 text-success">
            <span className="small">Redemption Discount:</span>
            <span className="fw-bold">-₹{redemptionPointsUsed.toLocaleString()}</span>
          </div>
        )}
        <hr />
        <div className="d-flex justify-content-between fw-bold">
          <span>Total Amount:</span>
          <span className="text-primary fs-5">₹{priceCalculation.total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default BookingSummarySidebar;