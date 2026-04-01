import React from 'react';

const HotelCardPricing = ({ offer, availableRoomsCount, minPrice, onViewDeal }) => {
  const isSoldOut = availableRoomsCount === 0;

  return (
    <div className="col-lg-3 col-md-12 border-start p-4 d-flex flex-column bg-light bg-opacity-10 text-center h-100">
      <div className="mb-auto">
        <div className="mb-3">
          {offer && offer !== "No current offer for now" ? (
            <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 rounded-pill px-3 py-2 small fw-bold animate__animated animate__pulse animate__infinite">
              <i className="bi bi-tag-fill me-1"></i> {offer}
            </span>
          ) : (
            <div style={{ height: '28px' }}>
            </div> 
          )}
        </div>

        <h2 className="fw-bolder text-dark mb-1" style={{ fontSize: '1.8rem', letterSpacing: '-0.5px' }}>
          Standard Room
        </h2>
        <div className="text-danger small fw-medium">
          Best price per night
        </div>
      </div>

      <div className="mt-4 pt-2">
        <div className="d-flex align-items-baseline justify-content-center gap-1 mb-1">
          <h3 className="fw-bold mb-0 text-dark" style={{ fontSize: '2.2rem' }}>
            {isSoldOut ? "---" : `₹${(minPrice || 3500).toLocaleString()}`}
          </h3>
          {!isSoldOut && <span className="text-muted small fw-medium">/night</span>}
        </div>
        
        <p className="text-muted xsmall mb-4" style={{ fontSize: '11px' }}>
          +₹{Math.round((minPrice || 3500) * 0.12).toLocaleString()} taxes & fees
        </p>
        
        <button 
          className={`btn ${isSoldOut ? 'btn-secondary disabled' : 'btn-primary'} w-100 py-2 fw-bold rounded-pill shadow-sm transition-all`} 
          onClick={onViewDeal}
          disabled={isSoldOut}
          style={{ height: '45px' }}
        >
          {isSoldOut ? 'Fully Booked' : 'Check Details'}
        </button>
      </div>
      
    </div>
  );
};

export default HotelCardPricing;