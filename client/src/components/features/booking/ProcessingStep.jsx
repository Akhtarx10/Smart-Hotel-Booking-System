import React from 'react';

const ProcessingStep = ({ hotelName }) => {
  return (
    <div className="animate__animated animate__fadeIn text-center py-5">
      <div className="spinner-border text-primary mb-4" style={{ width: '3rem', height: '3rem' }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <h3 className="fw-bold">Confirming Your Stay</h3>
      <p className="text-muted">We're finalizing your booking at {hotelName}. This will only take a moment.</p>
    </div>
  );
};

export default ProcessingStep;