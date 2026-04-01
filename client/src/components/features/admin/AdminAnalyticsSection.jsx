import React from 'react';
import { FaHotel, FaCalendarCheck } from 'react-icons/fa';

const AdminAnalyticsSection = ({ hotels }) => {
  // Normalize input: Handle case where 'hotels' might be an API response object { data: [...] }
  const dataArray = Array.isArray(hotels) ? hotels : (hotels?.data || []);

  if (!dataArray || dataArray.length === 0) {
    return <div className="text-center py-5 text-muted">No analytics data available.</div>;
  }

  return (
    <div className="analytics-section">
      <h5 className="fw-bold mb-4">Most Booked Hotels</h5>
      <div className="row g-4">
        {dataArray.map((hotel, index) => {
          // Normalize hotel fields to handle PascalCase vs camelCase inconsistencies
          const name = hotel.name || hotel.Name || 'Unknown Hotel';
          const location = hotel.location || hotel.Location || 'N/A';
          const image = hotel.image || hotel.Image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400';
          const bookings = hotel.bookingCount || hotel.BookingCount || hotel.totalBookings || 0;
          const rooms = hotel.totalRoomsCount || hotel.totalRooms || hotel.TotalRooms || 0;

          return (
          <div key={hotel._id || hotel.id || index} className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
              <div className="position-relative" style={{ height: '160px' }}>
                <img 
                  src={image} 
                  alt={name} 
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="position-absolute top-0 start-0 m-3">
                  <span className="badge bg-primary rounded-pill px-3">#{index + 1}</span>
                </div>
              </div>
              <div className="card-body p-3">
                <h6 className="fw-bold mb-1">{name}</h6>
                <p className="text-muted small mb-3">{location}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-2 text-primary">
                    <FaCalendarCheck />
                    <span className="fw-bold">{bookings}</span>
                    <span className="small text-muted">Bookings</span>
                  </div>
                  <div className="text-warning">
                    <FaHotel /> <span className="small text-muted">{rooms} Rooms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminAnalyticsSection;