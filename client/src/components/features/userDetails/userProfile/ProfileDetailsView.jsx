import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaGlobe, FaCalendarAlt } from "react-icons/fa";

const ProfileDetailsView = ({ currentUser, formatDate }) => {
  const detailItems = [
    { icon: <FaUser />, label: "Full Name", value: currentUser?.name || currentUser?.Name || 'N/A' },
    { icon: <FaEnvelope />, label: "Email Address", value: currentUser?.email || currentUser?.Email || 'N/A' },
    { icon: <FaPhone />, label: "Phone Number", value: currentUser?.contactNumber || currentUser?.ContactNumber || currentUser?.phone || "Not provided" },
    { icon: <FaMapMarkerAlt />, label: "Address", value: currentUser?.address || currentUser?.Address || "Not provided" },
    { icon: <FaCity />, label: "City", value: currentUser?.city || currentUser?.City || "Not provided" },
    { icon: <FaGlobe />, label: "Country", value: currentUser?.country || currentUser?.Country || "Not provided" },
    { icon: <FaCalendarAlt />, label: "Account Created", value: currentUser?.createdAt ? formatDate(currentUser.createdAt) : "N/A" }
  ];

  return (
    <div className="row g-4">
      {detailItems.map((item, idx) => (
        <div key={idx} className="col-md-6">
          <div className="p-3 rounded-4 border bg-light bg-opacity-25 h-100 transition-all shadow-hover">
            <div className="d-flex align-items-center mb-2">
              <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3 text-primary">{item.icon}</div>
              <label className="fw-bold small text-muted mb-0">{item.label}</label>
            </div>
            <p className="ms-5 mb-0 fw-bold text-dark text-break">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileDetailsView;