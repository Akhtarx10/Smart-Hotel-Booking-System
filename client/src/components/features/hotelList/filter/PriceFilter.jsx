import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalFilters } from "../../../../redux/hotelSlice";

const PriceFilter = ({ isOpen, onToggle, onClose }) => {
  const dispatch = useDispatch();
  const min = useSelector((state) => state.hotels?.filters?.priceMin ?? 0);
  const max = useSelector((state) => state.hotels?.filters?.priceMax ?? 20000);
  
  const minLimit = 0;
  const maxLimit = 20000;
  
  const minPos = ((min - minLimit) / (maxLimit - minLimit)) * 100;
  const maxPos = ((max - minLimit) / (maxLimit - minLimit)) * 100;

  return (
    <div className="dropdown">
      {/* UPDATED: Added position: relative and a high z-index to the thumbs 
        to force them to render above the custom div lines 
      */}
      <style>{`
        .dual-range-input::-webkit-slider-thumb {
          pointer-events: auto;
          cursor: pointer;
          position: relative;
          z-index: 10;
        }
        .dual-range-input::-moz-range-thumb {
          pointer-events: auto;
          cursor: pointer;
          position: relative;
          z-index: 10;
        }
      `}</style>

      <button 
        type="button"
        className={`btn btn-sm rounded-pill px-3 py-2 fw-bold d-flex align-items-center gap-2 transition-all ${min > minLimit || max < maxLimit ? 'bg-primary bg-opacity-10 text-primary border-primary' : 'btn-light border text-muted'}`} 
        onClick={onToggle}
      >
        <i className={`bi bi-currency-rupee ${min > minLimit || max < maxLimit ? 'text-primary' : 'text-success'}`}></i>
        <span>₹{min.toLocaleString()} - ₹{max.toLocaleString()}</span>
        <i className={`bi bi-chevron-down small ms-1 transition-all ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>
      
      {isOpen && (
        <div className="dropdown-menu show d-block shadow-lg border-0 rounded-4 mt-2 p-4 animate__animated animate__fadeIn" style={{ width: '280px', zIndex: 1100, position: 'absolute' }}>
          <h6 className="fw-bold mb-3 small text-uppercase text-muted tracking-wider">Price Range</h6>
          
          {/* Added zIndex: 0 to the wrapper to establish a clean stacking context */}
          <div className="position-relative mb-4 mt-2 px-2" style={{ height: '24px', zIndex: 0 }}>
            
            {/* LAYER 1: Background Track (zIndex: 1) */}
            <div 
              className="position-absolute top-50 start-0 w-100 bg-secondary bg-opacity-25 rounded" 
              style={{ height: '4px', transform: 'translateY(-50%)', zIndex: 1 }}
            ></div>
            
            {/* LAYER 2: Active Range Fill (zIndex: 2) */}
            <div 
              className="position-absolute top-50 bg-primary rounded" 
              style={{ 
                height: '4px', 
                transform: 'translateY(-50%)',
                left: `${minPos}%`,
                width: `${maxPos - minPos}%`,
                zIndex: 2 
              }}
            ></div>

            {/* LAYER 3: Min Slider (zIndex: 3 or 5) */}
            <input
              type="range" 
              min={minLimit} 
              max={maxLimit} 
              step="500"
              value={min}
              className="form-range position-absolute top-0 start-0 w-100 m-0 shadow-none h-100 dual-range-input"
              style={{ 
                pointerEvents: 'none', 
                background: 'transparent', 
                zIndex: min > maxLimit / 2 ? 5 : 4 
              }}
              onChange={(e) => dispatch(setGlobalFilters({ priceMin: Math.min(Number(e.target.value), max - 500) }))}
            />

            {/* LAYER 4: Max Slider (zIndex: 4) */}
            <input
              type="range" 
              min={minLimit} 
              max={maxLimit} 
              step="500"
              value={max}
              className="form-range position-absolute top-0 start-0 w-100 m-0 shadow-none h-100 dual-range-input"
              style={{ 
                pointerEvents: 'none', 
                background: 'transparent', 
                zIndex: max < maxLimit / 2 ? 5 : 3 
              }}
              onChange={(e) => dispatch(setGlobalFilters({ priceMax: Math.max(Number(e.target.value), min + 500) }))}
            />
          </div>
          
          <div className="d-flex justify-content-between mb-3">
            <div className="p-2 bg-light rounded-3 text-center flex-grow-1 me-2">
              <small className="d-block text-muted" style={{fontSize: '10px'}}>MIN</small>
              <span className="fw-bold small">₹{min.toLocaleString()}</span>
            </div>
            <div className="p-2 bg-light rounded-3 text-center flex-grow-1">
              <small className="d-block text-muted" style={{fontSize: '10px'}}>MAX</small>
              <span className="fw-bold small">₹{max.toLocaleString()}</span>
            </div>
          </div>
          
          <button type="button" className="btn btn-dark btn-sm w-100 rounded-pill py-2 fw-bold" onClick={onClose}>Apply Filter</button>
        </div>
      )}
    </div>
  );
};

export default PriceFilter;