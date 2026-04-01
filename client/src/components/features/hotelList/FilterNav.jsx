import React, { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { resetFilters } from "../../../redux/hotelSlice";
import FilterSearch from "./filter/FilterSearch";
import LocationFilter from "./filter/LocationFilter";
import PriceFilter from "./filter/PriceFilter";
import SortFilter from "./filter/SortFilter";
import FeaturesFilter from "./filter/FeaturesFilter";
 
const FilterNav = () => {
  const dispatch = useDispatch();
  const [activeMenu, setActiveMenu] = useState(null);
  const navRef = useRef(null);
 
  // Close dropdown when clicking outside the navbar
  useEffect(() => {
    const close = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setActiveMenu(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
 
  const closeMenu = useCallback(() => setActiveMenu(null), []);
 
  return (
    <nav className="bg-white border-bottom py-2 shadow-sm sticky-top" style={{ zIndex: 1090, top: 0 }} ref={navRef}>
      <div className="container d-flex align-items-center gap-2 flex-wrap px-3">
        <div className="flex-grow-1 d-none d-md-block" style={{ minWidth: '300px' }}>
          <FilterSearch />
        </div>
 
      <div className="d-flex gap-2 align-items-center flex-wrap py-1">
        <LocationFilter
        isOpen={activeMenu === 'loc'}
        onToggle={() => setActiveMenu(activeMenu === 'loc' ? null : 'loc')}
        onClose={closeMenu}
      />
 
        <PriceFilter
        isOpen={activeMenu === 'price'}
        onToggle={() => setActiveMenu(activeMenu === 'price' ? null : 'price')}
        onClose={closeMenu}
      />
 
        <SortFilter
        isOpen={activeMenu === 'sort'}
        onToggle={() => setActiveMenu(activeMenu === 'sort' ? null : 'sort')}
        onClose={closeMenu}
      />
 
        <FeaturesFilter
        isOpen={activeMenu === 'feat'}
        onToggle={() => setActiveMenu(activeMenu === 'feat' ? null : 'feat')}
      />
 
        <span className="vr mx-1 d-none d-md-block"></span>

        <button
          className="btn btn-link text-danger text-decoration-none btn-sm fw-bold px-2 flex-shrink-0"
          onClick={() => dispatch(resetFilters())}
        >
          Clear all
        </button>
      </div>
      </div>
    </nav>
  );
};
 
export default FilterNav;