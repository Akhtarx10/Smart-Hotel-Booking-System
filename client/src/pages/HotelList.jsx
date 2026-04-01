import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectFilteredHotels, resetFilters, fetchHotels } from "../redux/hotelSlice";
import HotelCard from "../components/features/hotelList/HotelCard";
import NavBar from "../components/layout/NavBar";
import FilterNav from "../components/features/hotelList/FilterNav";
import Footer from "../components/layout/Footer";

const HotelList = () => {
  const dispatch = useDispatch();
  const sortedHotels = useSelector(selectFilteredHotels);
  const { filters = {}, loading, error } = useSelector((state) => state.hotels);
  
  // Dependency on the filters object stringified to prevent unnecessary re-renders
  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    dispatch(fetchHotels(filters));
  }, [dispatch, filtersKey]);

  return (
    <div className="hotel-list-page">
      <NavBar />
      <FilterNav />

      <main className="container my-4">
        {/* Header Section */}
        <header className="mb-4">
          <h2 className="h4 mb-1">
            {filters.location && filters.location !== "Any region" 
              ? `Stays in ${filters.location}` 
              : "All Properties"}
          </h2>
          <p className="text-muted">{sortedHotels.length} results found</p>
        </header>

        {/* Content Logic */}
        {loading && <p className="text-center my-5">Loading properties...</p>}
        
        {error && <div className="alert alert-danger">Error: {error}</div>}

        {!loading && !error && (
          <div className="hotel-grid">
            {sortedHotels.length > 0 ? (
              sortedHotels.map((hotel) => (
                <HotelCard key={hotel._id} hotel={hotel} />
              ))
            ) : (
              <div className="text-center py-5">
                <h4>No matches found</h4>
                <p>Try adjusting your search criteria.</p>
                <button 
                  className="btn btn-outline-dark mt-2" 
                  onClick={() => dispatch(resetFilters())}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default HotelList;