import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUserFriends,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setGlobalFilters } from "../../../redux/hotelSlice";
import hotelBackgroundImage from "../../../assets/HotelBackgroundImg.png";
import NavBar from "../../layout/NavBar";

const Hero = () => {
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();

    try {
      if (location.trim() === "") {
        setErrorMessage("Please enter a destination to start searching.");
        // Auto-hide error after 4 seconds
        setTimeout(() => setErrorMessage(""), 4000);
        return;
      }

      setErrorMessage("");
      const searchLocation = location.trim();

      dispatch(
        setGlobalFilters({
          location: searchLocation,
          searchQuery: searchLocation,
          startDate: startDate ? startDate.toISOString() : null,
          endDate: endDate ? endDate.toISOString() : null,
          guests: guests,
        })
      );

      navigate("/hotelList");
    } catch (error) {
      console.error("Search Submission Error:", error);
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="hero-section text-center position-relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.5)), url(${hotelBackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Component-specific CSS for responsive pill layout and hover states */}
      <style>{`
        .search-pill-container {
          background: #ffffff;
          border-radius: 1.5rem;
          padding: 1rem;
          width: 100%;
          max-width: 1060px;
          margin: 0 auto;
        }
        .search-section {
          padding: 10px 20px;
          border-radius: 2rem;
          cursor: text;
          transition: background-color 0.2s ease;
        }
        .search-section:hover {
          background-color: #f8f9fa;
        }
        .react-datepicker-wrapper {
          width: 100%;
        }
        .react-datepicker__input-container input {
          width: 100%;
          cursor: pointer;
        }
        /* Desktop Layout Overrides */
        @media (min-width: 992px) {
          .search-pill-container {
            border-radius: 50rem;
            padding: 0.5rem 0.5rem 0.5rem 1.5rem;
          }
          .search-divider {
            border-right: 1px solid #e9ecef;
          }
        }
      `}</style>

      {/* NavBar inside background */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 100 }}>
        <NavBar isHomePage={true} />
      </div>

      <div
        className="container d-flex flex-column justify-content-center align-items-center flex-grow-1"
        style={{ zIndex: 1, paddingTop: "80px" }}
      >
        <h1
          className="text-white mb-3 fw-bolder animate__animated animate__fadeInDown"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-1px" }}
        >
          Find your next stay
        </h1>
        <p className="lead text-white opacity-75 mb-5 animate__animated animate__fadeInUp fw-medium">
          Compare hotel prices from over 100 sites for your perfect trip.
        </p>

        {/* Floating Error Badge */}
        {errorMessage && (
          <div className="badge bg-danger text-white rounded-pill px-4 py-2 mb-4 animate__animated animate__headShake shadow-sm fs-6">
            <i className="bi bi-exclamation-circle me-2"></i>
            {errorMessage}
          </div>
        )}

        {/* Main Search Form */}
        <form
          onSubmit={handleSearch}
          className="search-pill-container shadow-lg d-flex flex-column flex-lg-row align-items-center animate__animated animate__fadeInUp"
        >
          {/* Location Input */}
          <div className="search-section search-divider d-flex align-items-center flex-grow-1 w-100">
            <FaMapMarkerAlt className="text-primary fs-4 me-3 opacity-75" />
            <div className="text-start w-100">
              <label className="d-block text-muted text-uppercase fw-bold mb-0" style={{ fontSize: "10px", letterSpacing: "1px" }}>
                Location
              </label>
              <input
                type="text"
                className="form-control border-0 p-0 shadow-none bg-transparent fw-bold text-dark fs-6"
                placeholder="Where are you going?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          {/* Date Picker Input */}
          <div className="search-section search-divider d-flex align-items-center flex-grow-1 w-100 mt-2 mt-lg-0">
            <FaCalendarAlt className="text-primary fs-4 me-3 opacity-75" />
            <div className="text-start w-100">
              <label className="d-block text-muted text-uppercase fw-bold mb-0" style={{ fontSize: "10px", letterSpacing: "1px" }}>
                Check in &mdash; Check out
              </label>
              <DatePicker
                selectsRange={true}
                startDate={startDate}
                endDate={endDate}
                onChange={(update) => setDateRange(update)}
                isClearable={true}
                minDate={new Date()}
                placeholderText="Add dates"
                className="form-control border-0 p-0 shadow-none bg-transparent fw-bold text-dark fs-6"
                dateFormat="MMM d, yyyy" // Changed to a more readable format (e.g., Oct 24, 2023)
              />
            </div>
          </div>

          {/* Guests Input */}
          <div className="search-section d-flex align-items-center flex-grow-1 w-100 mt-2 mt-lg-0">
            <FaUserFriends className="text-primary fs-4 me-3 opacity-75" />
            <div className="text-start w-100">
              <label className="d-block text-muted text-uppercase fw-bold mb-0" style={{ fontSize: "10px", letterSpacing: "1px" }}>
                Guests
              </label>
              <input
                type="number"
                min="1"
                className="form-control border-0 p-0 shadow-none bg-transparent fw-bold text-dark fs-6"
                placeholder="Add guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="mt-3 mt-lg-0 ms-lg-2 w-100" style={{ maxWidth: "200px" }}>
            <button
              type="submit"
              className="btn btn-primary rounded-pill w-100 d-flex align-items-center justify-content-center gap-2 shadow-sm transition-all"
              style={{ height: "60px", fontSize: "1.1rem" }}
            >
              <FaSearch />
              <span className="fw-bold">Search</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Hero;