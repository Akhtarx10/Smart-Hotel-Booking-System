import React, { useEffect, useMemo } from "react";
import { useParams, Link} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import NavBar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";
import RoomList from "../components/features/hotel/RoomList";
import ReviewSection from "../components/features/review/ReviewSection";
import HotelHero from "../components/features/hotelDetails/HotelHero";
import HotelHighlights from "../components/features/hotelDetails/HotelHighlights";
import HotelDescription from "../components/features/hotelDetails/HotelDescription";
import HotelAmenities from "../components/features/hotelDetails/HotelAmenities";
import BookingSidebar from "../components/features/hotelDetails/BookingSidebar";
import { addToRecentVisits } from "../redux/userSlice";
import { fetchHotelById, clearSelectedHotel } from "../redux/hotelSlice";
import { selectRoomsByHotel, fetchRoomsByHotel } from "../redux/roomSlice";

const HotelDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const hotel = useSelector((state) => state.hotels.selectedHotel);
  const { user } = useSelector((state) => state.auth);
  const role = (user?.role || user?.Role || 'guest').toLowerCase();
  const hotelLoading = useSelector((state) => state.hotels.loading);
  const hotelError = useSelector((state) => state.hotels.error);
  const roomsByHotel = useSelector((state) => selectRoomsByHotel(state, id));
  const roomsLoading = useSelector((state) => state.rooms.loading);


  const availableRoomsCount = useMemo(() => {
    return roomsByHotel.reduce((total, room) => {
      return total + (room.roomsLeft ?? 0);
    }, 0);
  }, [roomsByHotel]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      dispatch(fetchHotelById(id));
      dispatch(fetchRoomsByHotel(id));
    }
    return () => dispatch(clearSelectedHotel());
  }, [dispatch, id]);

  useEffect(() => {
    if (hotel) {
      dispatch(addToRecentVisits(hotel));
    }
  }, [hotel, dispatch]);

  const handleQuickBook = () => {
    
    const roomsWithAvailability = roomsByHotel.filter(r => (r.roomsLeft ?? 0) > 0);
    
    if (roomsWithAvailability.length > 0) {
      const roomsSection = document.getElementById('rooms');
      if (roomsSection) {
        roomsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      const toast = document.createElement('div');
      toast.className = 'position-fixed bottom-0 start-50 translate-middle-x mb-3 p-3 bg-danger text-white rounded-3 shadow-lg';
      toast.innerHTML = '❌ Sorry, no rooms are currently available. Please try different dates.';
      toast.style.zIndex = '9999';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }
  };

  const handleShareProperty = () => {
    const toast = document.createElement('div');
    toast.className = 'position-fixed bottom-0 start-50 translate-middle-x mb-3 p-3 bg-warning text-dark rounded-3 shadow-lg';
    toast.innerHTML = '⚠️ Share property feature is currently unavailable. Thank you for your interest!';
    toast.style.zIndex = '9999';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  if (hotelLoading) return (
    <div className="vh-100 d-flex align-items-center justify-content-center">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  if (hotelError || !hotel) return (
    <div className="text-center mt-5 py-5 min-vh-100">
      <h3 className="text-danger">{hotelError || "Hotel not found."}</h3>
      <Link to="/hotelList" className="btn btn-dark mt-3 rounded-pill">Back to Listings</Link>
    </div>
  );

  return (
    <div className="bg-white min-vh-100 d-flex flex-column">
      <NavBar />

      <main className="flex-grow-1">
        <HotelHero hotel={hotel} handleShareProperty={handleShareProperty} />

        <div className="container">
          <div className="row g-5">
            {/* Left Column */}
            <div className="col-lg-8">
              <HotelHighlights />

              <hr className="my-5 opacity-10" />

              <HotelDescription description={hotel.description} />

              <HotelAmenities amenities={hotel.amenities} />

              {/* Room Selection */}
              <section id="rooms" className="pt-5 border-top">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h3 className="fw-bold mb-0">Available Room Types</h3>
                  {!roomsLoading && (
                    <span className="badge bg-dark px-3 py-2 rounded-pill">{availableRoomsCount} rooms left</span>
                  )}
                </div>
                
                {roomsLoading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                  </div>
                ) : roomsByHotel.length > 0 ? (
                  <RoomList rooms={roomsByHotel} hotelId={hotel._id} />
                ) : (
                  <div className="alert alert-warning rounded-4 p-4">No rooms available for these dates.</div>
                )}
              </section>
            </div>

            {/* Right Column */}
            <div className="col-lg-4">
              <BookingSidebar hotel={hotel} handleQuickBook={handleQuickBook} role={role} />
            </div>
          </div>

          {/* Reviews Section */}
          <section className="mt-5 pt-5 border-top">
            <ReviewSection hotelId={hotel._id} hotelName={hotel.name} />
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HotelDetails;