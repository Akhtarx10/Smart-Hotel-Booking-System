import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalFilters } from "../../../../redux/hotelSlice";

const FeaturesFilter = ({ isOpen, onToggle }) => {
  const dispatch = useDispatch();
  const selected = useSelector((state) => state.hotels?.filters?.advancedFeatures || []);
  const FEATURES = ["Sea View", "Pool", "Breakfast included", "Free WiFi", "Spa", "Gym"];
  
  const count = selected?.length || 0;

  const handleToggle = (feat) => {
    const next = selected.includes(feat)
      ? selected.filter(f => f !== feat)
      : [...selected, feat];
    
    dispatch(setGlobalFilters({ advancedFeatures: next }));
  };

  return (
    <div className="dropdown">
      <button 
        className={`btn btn-sm rounded-pill px-3 py-2 fw-bold d-flex align-items-center gap-2 transition-all ${count > 0 ? 'bg-primary bg-opacity-10 text-primary border-primary' : 'btn-light border text-muted'}`} 
        onClick={onToggle}
      >
        <i className={`bi bi-sliders2 ${count > 0 ? 'text-primary' : 'text-warning'}`}></i>
        <span>Features {count > 0 ? `(${count})` : ''}</span>
        <i className={`bi bi-chevron-down small ms-1 transition-all ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>
      {isOpen && (
        <div className="dropdown-menu show d-block shadow-lg border-0 rounded-4 mt-2 p-3 animate__animated animate__fadeIn" style={{ minWidth: '220px', zIndex: 1100, position: 'absolute' }}>
          <h6 className="fw-bold mb-3 small text-uppercase text-muted tracking-wider">Property Features</h6>
          {FEATURES.map(f => (
            <div
              key={f}
              className="form-check rounded-3 px-2 py-1 mb-1 transition-all"
              style={{ cursor: 'pointer', marginLeft: '1.5rem' }}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(f);
              }}
            >
              <input
                className="form-check-input"
                type="checkbox"
                checked={selected?.includes(f)}
                onChange={() => {}} 
                id={`feat-${f}`}
              />
              <label className="form-check-label small fw-medium ms-1" htmlFor={`feat-${f}`} style={{ cursor: 'pointer' }}>
                {f}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturesFilter;