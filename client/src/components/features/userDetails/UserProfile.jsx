import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { formatDate } from '../../../utils/formatters'; // Import formatDate
import { logout } from "../../../redux/authSlice";
import ProfileHeader from "./userProfile/ProfileHeader";
import ProfileDetailsView from "./userProfile/ProfileDetailsView";
import ProfileEditForm from "./userProfile/ProfileEditForm";
import PasswordChangeSection from "./userProfile/PasswordChangeSection";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5600';

const UserProfile = ({ 
  currentUser, 
  isEditMode, 
  setIsEditMode, 
  formData, 
  handleInputChange, 
  handleSaveProfile,
  editSuccess,
  loading = false
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isForgotMode, setIsForgotMode] = useState(false);

  const handlePasswordSubmit = async (passwordData) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/change-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword: isForgotMode ? undefined : passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      // Handle 401 - session expired
      if (response.status === 401) {
        console.error("Unauthorized - session expired");
        dispatch(logout());
        navigate("/login", { state: { message: "Session expired. Please login again." } });
        return false;
      }

      const data = await response.json();
      return data.success;
    } catch (error) {
      console.error("Error updating password:", error);
      return false;
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 overflow-hidden animate__animated animate__fadeIn">
      <div className="card-body p-4">
        <ProfileHeader isEditMode={isEditMode} setIsEditMode={setIsEditMode} />

        {isEditMode ? (
          <ProfileEditForm 
            formData={formData} 
            handleInputChange={handleInputChange} 
            handleSaveProfile={handleSaveProfile} 
            setIsEditMode={setIsEditMode} 
            loading={loading} 
          />
        ) : (
          <ProfileDetailsView currentUser={currentUser} formatDate={formatDate} />
        )}

        <PasswordChangeSection 
          onPasswordSubmit={handlePasswordSubmit} 
          isForgotMode={isForgotMode} 
          setIsForgotMode={setIsForgotMode} 
        />
      </div>
    </div>
  );
};

export default UserProfile;
