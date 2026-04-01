import React from 'react';
import { FaSave, FaTimes } from "react-icons/fa";

const ProfileEditForm = ({ formData, handleInputChange, handleSaveProfile, setIsEditMode, loading }) => {
  return (
    <form className="animate__animated animate__fadeIn">
      <div className="row g-4">
        <div className="col-12">
          <div className="form-floating">
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="form-control rounded-3" id="nameInput" placeholder="Full Name" />
            <label htmlFor="nameInput" className="fw-bold small text-muted">Full Name</label>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-floating">
            <input type="email" name="email" value={formData.email} className="form-control rounded-3" id="emailInput" placeholder="Email" disabled />
            <label htmlFor="emailInput" className="fw-bold small text-muted">Email</label>
            <small className="text-muted">Email cannot be changed</small>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-floating">
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="form-control rounded-3" id="phoneInput" placeholder="Phone" />
            <label htmlFor="phoneInput" className="fw-bold small text-muted">Phone Number</label>
          </div>
        </div>
        <div className="col-12">
          <div className="form-floating">
            <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="form-control rounded-3" id="addressInput" placeholder="Address" />
            <label htmlFor="addressInput" className="fw-bold small text-muted">Address</label>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-floating">
            <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="form-control rounded-3" id="cityInput" placeholder="City" />
            <label htmlFor="cityInput" className="fw-bold small text-muted">City</label>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-floating">
            <input type="text" name="country" value={formData.country} onChange={handleInputChange} className="form-control rounded-3" id="countryInput" placeholder="Country" />
            <label htmlFor="countryInput" className="fw-bold small text-muted">Country</label>
          </div>
        </div>
      </div>
      <div className="mt-4 d-flex gap-2">
        <button type="button" onClick={handleSaveProfile} className="btn btn-primary rounded-pill px-4" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Saving...
            </>
          ) : (
            <>
              <FaSave className="me-2" />
              Save Changes
            </>
          )}
        </button>
        <button type="button" onClick={() => setIsEditMode(false)} className="btn btn-outline-secondary rounded-pill px-4" disabled={loading}>
          <FaTimes className="me-2" />
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ProfileEditForm;