import React, { useState } from 'react';
import { FaShieldAlt, FaCheckCircle, FaKey } from "react-icons/fa";

const PasswordChangeSection = ({ onPasswordSubmit, isForgotMode, setIsForgotMode }) => {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) setPasswordErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!isForgotMode && !passwordData.currentPassword) newErrors.currentPassword = "Current password is required";
    if (passwordData.newPassword.length < 8) newErrors.newPassword = "New password must be at least 8 characters";
    if (!isForgotMode && passwordData.newPassword === passwordData.currentPassword) newErrors.newPassword = "New password cannot be the same as current";
    if (passwordData.newPassword !== passwordData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setPasswordLoading(true);
    const success = await onPasswordSubmit(passwordData);
    setPasswordLoading(false);

    if (success) {
      setPasswordSuccess(true);
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => {
        setPasswordSuccess(false);
        setShowPasswordForm(false);
        setIsForgotMode(false);
      }, 3000);
    } else {
      setPasswordErrors({ server: "Failed to update password. Please check your credentials." });
    }
  };

  return (
    <div className="mt-5 pt-4 border-top">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center">
          <div className="bg-dark bg-opacity-10 p-3 rounded-3 me-3">
            <FaShieldAlt className="text-dark fs-4" />
          </div>
          <div>
            <h5 className="fw-bold mb-0">Security Settings</h5>
            <p className="text-muted small mb-0">Update your password and account security</p>
          </div>
        </div>
      </div>

      {passwordSuccess && (
        <div className="alert alert-success border-0 shadow-sm rounded-3 mb-4 animate__animated animate__fadeIn">
          <FaCheckCircle className="me-2" /> Password updated successfully!
        </div>
      )}

      {!showPasswordForm ? (
        <div className="d-flex flex-wrap gap-3">
          <button onClick={() => setShowPasswordForm(true)} className="btn btn-outline-dark rounded-pill px-4 fw-bold">
            <FaKey className="me-2" /> Change Password
          </button>
          <button onClick={() => { setIsForgotMode(true); setShowPasswordForm(true); }} className="btn btn-link text-muted text-decoration-none small">
            Forgot current password?
          </button>
        </div>
      ) : (
        <div className="card border-0 bg-light bg-opacity-50 rounded-4 p-4 animate__animated animate__fadeIn">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {passwordErrors.server && (
                <div className="col-12">
                  <div className="alert alert-danger py-2 small border-0 shadow-sm">{passwordErrors.server}</div>
                </div>
              )}
              {!isForgotMode && (
                <div className="col-md-4">
                  <div className="form-floating">
                    <input
                      type="password"
                      name="currentPassword"
                      className={`form-control border-0 shadow-sm ${passwordErrors.currentPassword ? 'is-invalid' : ''}`}
                      placeholder="Current Password"
                      value={passwordData.currentPassword}
                      onChange={handleInputChange}
                    />
                    <label className="small fw-bold text-muted">Current Password</label>
                    {passwordErrors.currentPassword && <div className="invalid-feedback small">{passwordErrors.currentPassword}</div>}
                  </div>
                </div>
              )}
              <div className="col-md-4">
                <div className="form-floating">
                  <input
                    type="password"
                    name="newPassword"
                    className={`form-control border-0 shadow-sm ${passwordErrors.newPassword ? 'is-invalid' : ''}`}
                    placeholder="New Password"
                    value={passwordData.newPassword}
                    onChange={handleInputChange}
                  />
                  <label className="small fw-bold text-muted">New Password</label>
                  {passwordErrors.newPassword && <div className="invalid-feedback small">{passwordErrors.newPassword}</div>}
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input
                    type="password"
                    name="confirmPassword"
                    className={`form-control border-0 shadow-sm ${passwordErrors.confirmPassword ? 'is-invalid' : ''}`}
                    placeholder="Confirm New Password"
                    value={passwordData.confirmPassword}
                    onChange={handleInputChange}
                  />
                  <label className="small fw-bold text-muted">Confirm New Password</label>
                  {passwordErrors.confirmPassword && <div className="invalid-feedback small">{passwordErrors.confirmPassword}</div>}
                </div>
              </div>
            </div>
            <div className="mt-4 d-flex gap-2">
              <button type="submit" className="btn btn-dark rounded-pill px-4 fw-bold" disabled={passwordLoading}>
                {passwordLoading ? "Updating..." : "Update Password"}
              </button>
              <button type="button" onClick={() => { setShowPasswordForm(false); setIsForgotMode(false); }} className="btn btn-light rounded-pill px-4" disabled={passwordLoading}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PasswordChangeSection;