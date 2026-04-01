import React from 'react';
import { formatId, getStatusBadge } from '../../../utils/formatters'; // Import formatters

const AdminBookingSection = ({ bookings }) => {
  if (bookings.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">No bookings found</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover">
        <thead className="table-light">
          <tr>
            <th>Booking ID</th>
            <th>Guest</th>
            <th>Hotel</th>
            <th>Room</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            return (
              <tr key={booking._id}>
                <td className="fw-bold">#{booking._id}</td> {/* Use formatId */}
                <td>
                  <div className="fw-bold">{booking.userName}</div>
                  <div className="small text-muted">{booking.userEmail}</div>
                </td>
                <td>
                  <div className="fw-bold">{booking.hotelName}</div>
                  <div className="small text-muted">{booking.hotelLocation}</div>
                </td>
                <td>{booking.roomType}</td>
                <td className="small">
                  {booking.checkInDate ? new Date(booking.checkInDate).toLocaleDateString() : "N/A"}
                </td>
                <td className="small">
                  {booking.checkOutDate ? new Date(booking.checkOutDate).toLocaleDateString() : "N/A"}
                </td>
                <td>
                  {getStatusBadge(booking.status)} {/* Use getStatusBadge */}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBookingSection;