import React from 'react';

const HotelCardImage = ({ image, name, availableRoomsCount }) => {
  return (
    <div className="col-lg-3 col-md-4 p-3 position-relative">
      <div className="rounded-4 overflow-hidden h-100 shadow-sm" style={{ minHeight: '210px' }}>
        <img 
          src={image} 
          className="w-100 h-100 object-fit-cover transition-all" 
          alt={name} 
          style={{ transition: 'transform 0.6s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        {availableRoomsCount === 0 && (
          <div 
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }}
          >
            <span className="badge bg-white text-dark px-3 py-2 rounded-pill fw-bold shadow-sm">Sold Out</span>
          </div>
        )}
      </div>
      <button className="btn btn-white position-absolute top-0 end-0 m-4 rounded-circle shadow border-0 d-flex align-items-center justify-content-center p-0" style={{ width: '34px', height: '34px', zIndex: 5, backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} aria-label="Add to wishlist">
        <i className="bi bi-heart text-danger"></i>
      </button>
    </div>
  );
};

export default HotelCardImage;