import React from 'react';
import { FaUser, FaEdit } from "react-icons/fa";

const ProfileHeader = ({ isEditMode, setIsEditMode }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div className="d-flex align-items-center">
        <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
          <FaUser className="text-primary fs-4" />
        </div>
        <div>
          <h4 className="fw-bold mb-0">Profile Information</h4>
          <p className="text-muted small mb-0">Manage your personal details</p>
        </div>
      </div>
      {!isEditMode && (
        <button
          onClick={() => setIsEditMode(true)}
          className="btn btn-primary btn-sm rounded-pill px-4 fw-bold shadow-sm"
        >
          <FaEdit className="me-2" />
          Edit Profile
        </button>
      )}
    </div>
  );
};

export default ProfileHeader;