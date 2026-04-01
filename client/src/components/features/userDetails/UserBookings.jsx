import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { formatDate, formatId, formatCurrency, getStatusBadge } from'../../../utils/formatters'; // Import formatters
import { logout } from "../../../redux/authSlice";
import BookingStats from "./userBooking/BookingStats";
import BookingFilters from "./userBooking/BookingFilters";
import BookingCard from "./userBooking/BookingCard";
import BookingDetailsModal from "./userBooking/BookingDetailsModal";
import CancelBookingModal from "./userBooking/CancelBookingModal";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5600';

const UserBookings = ({ bookings: propBookings, loading: propLoading, onBookingCancelled }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [bookings, setBookings] = useState(propBookings || []);
  const [loading, setLoading] = useState(propLoading || false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [activeFilter, setActiveTab] = useState('upcoming'); // upcoming, past, cancelled, all

  useEffect(() => {
    setBookings(propBookings || []);
  }, [propBookings]);

  useEffect(() => {
    setLoading(propLoading);
  }, [propLoading]);

  const calculateBookingPrice = (booking) => {
    if (!booking) return 0;

    // 1. Use pre-calculated totalPrice from backend if available (handle string or number)
    const apiTotal = parseFloat(booking.totalPrice);
    if (!isNaN(apiTotal) && apiTotal > 0) return apiTotal;

    // 2. Fallback calculation
    const checkIn = new Date(booking.checkInDate);
    const checkOut = new Date(booking.checkOutDate);
    if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) return 0;

    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    
    // Check all possible nested paths for price
    const roomPrice = 
      parseFloat(booking.room?.price) || 
      parseFloat(booking.room?.Price) || 
      parseFloat(booking.roomId?.price) || 
      parseFloat(booking.roomId?.Price) || 
      booking.roomPrice || 
      booking.RoomPrice || 0;
      
    const base = roomPrice * nights * (booking.numberOfRooms || 1);
    return base + (base * 0.12) + (booking.extrasAmount || 0) - (booking.redemptionDiscountAmount || 0);
  };

  const canCancelBooking = (booking) => {
    const status = booking.status?.toLowerCase();
    if (!booking || status === 'cancelled' || status === 'completed') return false;
    const checkInDate = new Date(booking.checkInDate);
    const currentDate = new Date();
    const oneDayInMs = 24 * 60 * 60 * 1000;
    return (checkInDate.getTime() - currentDate.getTime() >= oneDayInMs);
  };

  const handleViewDetails = async (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
    setDetailsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings/${booking._id}/details`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      // Handle 401 - session expired
      if (response.status === 401) {
        console.error("Unauthorized - session expired");
        dispatch(logout());
        navigate("/login", { state: { message: "Session expired. Please login again." } });
        return;
      }

      const data = await response.json();

      if (data.success) {
        setBookingDetails(data.data);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error("Error loading booking details:", error);
      alert("Could not load full details. Showing basic information.");
      setBookingDetails({ ...booking, hotel: { name: booking.hotelName }, room: { type: booking.roomType } });
    }
    setDetailsLoading(false);
  };
  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (!selectedBooking) return;
    
    setCancelLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/bookings/${selectedBooking._id}/cancel`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      // Handle 401 - session expired
      if (response.status === 401) {
        console.error("Unauthorized - session expired");
        dispatch(logout());
        navigate("/login", { state: { message: "Session expired. Please login again." } });
        return;
      }

      const data = await response.json();

      if (data.success) {
        // Update bookings list
        const updatedBookings = bookings.map(b => 
          b._id === selectedBooking._id 
            ? { ...b, status: 'cancelled' }
            : b
        );
        setBookings(updatedBookings);
        
        // Close modal
        setShowCancelModal(false);
        setSelectedBooking(null);
        
        // If there's a callback, call it
        if (onBookingCancelled) {
          onBookingCancelled(selectedBooking._id);
        }
        
        alert('Booking cancelled successfully!');
        if (showDetailsModal) setShowDetailsModal(false);
      } else {
        alert(data.message || 'Failed to cancel booking');
      }
    } catch (error) {
      console.error("Error cancelling booking:", error);
      alert('Error cancelling booking. Please try again.');
    }
    setCancelLoading(false);
  };

  const filteredBookings = useMemo(() => {
    const now = new Date();
    return bookings.filter(booking => {
      const checkIn = new Date(booking.checkInDate);
      const status = booking.status?.toLowerCase();
      
      if (activeFilter === 'upcoming') return checkIn >= now && !['cancelled', 'completed'].includes(status);
      if (activeFilter === 'past') return (checkIn < now && status !== 'cancelled') || status === 'completed';
      if (activeFilter === 'cancelled') return status === 'cancelled';
      return true;
    }).sort((a, b) => {
      const dateA = new Date(a.checkInDate || 0);
      const dateB = new Date(b.checkInDate || 0);
      return dateB - dateA;
    });
  }, [bookings, activeFilter]);

  const stats = useMemo(() => ({
    total: bookings.length,
    upcoming: bookings.filter(b => new Date(b.checkInDate) >= new Date() && b.status !== 'cancelled').length
  }), [bookings]);

  return (
    <>
      <div className="animate__animated animate__fadeIn">
        <BookingStats stats={stats} />

        <BookingFilters 
          activeFilter={activeFilter} 
          setActiveTab={setActiveTab} 
        />

        {loading ? (
          <div className="row g-4">
            {[1, 2].map(i => (
              <div key={i} className="col-12 card border-0 shadow-sm rounded-4 p-4 placeholder-glow">
                <div className="placeholder col-4 mb-3 py-3 rounded"></div>
                <div className="placeholder col-8 mb-2"></div>
                <div className="placeholder col-6"></div>
              </div>
            ))}
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="row g-4">
            {filteredBookings.map((booking) => (
              <div key={booking._id} className="col-12">
                <BookingCard 
                  booking={booking}
                  getStatusBadge={getStatusBadge}
                  formatId={formatId}
                  formatDate={formatDate}
                  onViewDetails={handleViewDetails}
                  canCancel={canCancelBooking(booking)}
                  onCancel={handleCancelClick}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
            <div className="display-1 text-light mb-4">🧳</div>
            <h3 className="fw-bold text-dark">No {activeFilter} bookings</h3>
            <p className="text-muted mb-4">Ready for your next adventure? Explore our top-rated hotels.</p>
            <Link to="/hotelList" className="btn btn-primary rounded-pill px-5 py-2 fw-bold shadow-sm">
              Find a Hotel
            </Link>
          </div>
        )}
      </div>

      <BookingDetailsModal
        show={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        loading={detailsLoading}
        details={bookingDetails}
        formatId={formatId}
        formatDate={formatDate}
        formatCurrency={formatCurrency}
        getStatusBadge={getStatusBadge}
        calculatePrice={calculateBookingPrice}
        onCancelClick={() => {
          setShowDetailsModal(false);
          handleCancelClick(selectedBooking);
        }}
      />

      <CancelBookingModal
        show={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        loading={cancelLoading}
        booking={selectedBooking}
        onConfirm={handleConfirmCancel}
        formatDate={formatDate}
      />
    </>
  );
};

export default UserBookings;
