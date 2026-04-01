import React from 'react';

const HotelCardInfo = ({ stars, name, location, features, amenities, rating, tag, reviewsCount }) => {
  const displayFeatures = (features || amenities || []).slice(0, 4);

  return (
    <div className="col-lg-6 col-md-8 p-4 d-flex flex-column">
      <div className="mb-auto">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="d-flex text-warning small">
            {"★".repeat(stars || 4)}
          </div>
          <span className="text-muted opacity-50">|</span>
          <small className="text-muted text-uppercase fw-bold tracking-widest" style={{ fontSize: '10px', letterSpacing: '1px' }}>
            Verified Quality
          </small>
        </div>
        
        <h3 className="fw-bold text-dark mb-1 h4">{name}</h3>
        
        <p className="text-muted small mb-3 d-flex align-items-center gap-1">
          <i className="bi bi-geo-alt text-primary"></i> {location}
        </p>
        
        <div className="d-flex flex-wrap gap-2 mb-4">
          {displayFeatures.map((f, i) => (
            <div key={i} className="small d-flex align-items-center gap-1 text-secondary bg-light px-2 py-1 rounded-pill" style={{ fontSize: '11px' }}>
              <i className="bi bi-patch-check text-primary"></i> {f}
            </div>
          ))}
        </div>
      </div>

      <div className="d-flex align-items-center gap-3 mt-2 pt-2">
        <div className="bg-primary bg-opacity-10 text-primary fw-bold d-flex align-items-center justify-content-center rounded-3 shadow-sm px-3" style={{ height: '42px', fontSize: '1rem', minWidth: 'fit-content' }}>
          {rating > 0 ? `${rating.toFixed(1)} / 5` : "New"}
        </div>
        <div>
          <div className="fw-bold text-dark small mb-0">{tag || (rating > 4.5 ? "Exceptional" : "Highly Rated")}</div>
          <div className="text-muted xsmall" style={{ fontSize: '11px' }}>
            {reviewsCount || 0} verified guest {reviewsCount === 1 ? 'review' : 'reviews'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCardInfo;