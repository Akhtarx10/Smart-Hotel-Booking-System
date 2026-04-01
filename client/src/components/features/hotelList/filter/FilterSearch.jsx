import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGlobalFilters } from "../../../../redux/hotelSlice";

const FilterSearch = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.hotels?.filters?.searchQuery || "");
  const [localInput, setLocalInput] = useState(searchQuery);

  // Sync local state if Redux changes (like on Reset)
  useEffect(() => {
    setLocalInput(searchQuery);
  }, [searchQuery]);

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalInput(val);
    dispatch(setGlobalFilters({ searchQuery: val }));
  };

  return (
    <div className="input-group input-group-sm">
      <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
        <i className="bi bi-search text-muted"></i>
      </span>
      <input
        type="text"
        className="form-control border-start-0 rounded-end-pill shadow-none"
        style={{ height: '38px' }}
        placeholder="Search location or hotel name..."
        value={localInput}
        onChange={handleChange}
      />
    </div>
  );
};

export default FilterSearch;