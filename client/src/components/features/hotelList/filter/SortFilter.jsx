import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalFilters } from "../../../../redux/hotelSlice";

const SortFilter = ({ isOpen, onToggle, onClose }) => {
  const dispatch = useDispatch();
  const selected = useSelector((state) => state.hotels?.filters?.sortBy || "Featured stays");
  
  const options = ["Featured stays", "Price ascending", "Price descending", "Rating & Recommended"];

  const handleSelect = (s) => {
    dispatch(setGlobalFilters({ sortBy: s }));
    onClose();
  };

  return (
    <div className="dropdown">
      <button 
        type="button"
        className={`btn btn-sm rounded-pill px-3 py-2 fw-bold d-flex align-items-center gap-2 transition-all ${selected && selected !== "Featured stays" ? 'bg-primary bg-opacity-10 text-primary border-primary' : 'btn-light border text-muted'}`} 
        onClick={onToggle}
      >
        <i className={`bi bi-sort-down ${selected && selected !== "Featured stays" ? 'text-white' : 'text-info'}`}></i>
        <span>{selected || "Featured stays"}</span>
        <i className={`bi bi-chevron-down small ms-1 transition-all ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>
      {isOpen && (
        <div className="dropdown-menu show d-block shadow-lg border-0 rounded-4 mt-2 p-2 animate__animated animate__fadeIn" style={{ minWidth: '200px', zIndex: 1100, position: 'absolute' }}>
          {options.map(s => (
            <button
              type="button"
              key={s}
              className={`dropdown-item rounded-3 py-2 mb-1 ${selected === s ? 'bg-primary text-white' : ''}`}
              onClick={() => handleSelect(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SortFilter;  