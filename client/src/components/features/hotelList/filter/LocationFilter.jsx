import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalFilters } from "../../../../redux/hotelSlice";

const LocationFilter = ({ isOpen, onToggle, onClose }) => {
  const dispatch = useDispatch();
  const selected = useSelector((state) => state.hotels?.filters?.location || "Any region");
  const LOCATIONS = ["Any region", "Mumbai", "Kolkata", "Bangalore", "Goa", "Delhi", "Manali"];

  const handleSelect = (l) => {
    dispatch(setGlobalFilters({ location: l }));
    onClose();
  };

  return (
    <div className="dropdown">
      <button 
        type="button"
        className={`btn btn-sm rounded-pill px-3 py-2 fw-bold d-flex align-items-center gap-2 transition-all ${selected && selected !== "Any region" ? 'bg-primary bg-opacity-10 text-primary border-primary' : 'btn-light border text-muted'}`} 
        onClick={onToggle}
      >
        <i className={`bi bi-geo-alt ${selected && selected !== "Any region" ? 'text-white' : 'text-primary'}`}></i> 
        <span>{selected || "Any region"}</span>
        <i className={`bi bi-chevron-down small ms-1 transition-all ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>
      {isOpen && (
        <div className="dropdown-menu show d-block shadow-lg border-0 rounded-4 mt-2 p-2 animate__animated animate__fadeIn" style={{ minWidth: '200px', zIndex: 1100, position: 'absolute' }}>
          {LOCATIONS.map(l => (
            <button
              type="button"
              key={l}
              className={`dropdown-item rounded-3 py-2 mb-1 ${selected === l ? 'bg-primary text-white' : ''}`}
              onClick={() => handleSelect(l)}
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationFilter;