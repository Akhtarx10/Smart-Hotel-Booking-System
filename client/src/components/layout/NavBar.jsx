import { FaHome, FaPhoneAlt, FaUser, FaUserCircle, FaCog, FaCalendarAlt, FaQuestionCircle, FaSignOutAlt, FaConciergeBell } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoMenu, IoClose } from "react-icons/io5";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";

const NavBar = ({ isHomePage = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // NEW: Local state to toggle the Profile/Account dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  // FIX: Normalize role to lowercase for consistent comparison
  const role = (user?.role || user?.Role || (isAuthenticated ? "guest" : "public")).toLowerCase();

  const handleLogout = () => {
    dispatch(logout());
    setIsDropdownOpen(false); // Close dropdown on logout
    navigate("/");
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // NEW: Function to toggle the account dropdown
  const toggleDropdown = (e) => {
    e.preventDefault();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleListProperty = (e) => {
    e.preventDefault();
    if (isAuthenticated && role === "manager") {
      navigate("/manager");
    } else {
      navigate("/login");
    }
  };

  return (
    <div
      style={{ 
        backgroundColor: !isHomePage ? "rgba(33, 37, 41, 0.95)" : "transparent",
        width: "100%",
        backdropFilter: !isHomePage ? "blur(10px)" : "none",
        transition: "all 0.3s ease",
        position: isHomePage ? "absolute" : "relative",
        zIndex: 1100,
        top: 0
      }}
    >
      <nav className="py-1 py-md-2 navbar-mobile-friendly">
        <div
          className="w-100 d-flex justify-content-between align-items-center mx-auto px-3 px-md-5"
          style={{
            maxWidth: "100%",
          }}
        >
          {/* Logo Section - Transparent Background */}
          <div
            className="logo-section"
            style={{
              padding: "0.25rem 0",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Link to="/" style={{ display: "flex", alignItems: "center" }}>
              <img
                src="/CheckInFinal.png"
                width={150}
                height={40}
                alt="Hotel Logo"
                className="navbar-logo"
                style={{
                  backgroundColor: "transparent",
                  display: "block",
                  objectFit: "contain",
                  marginLeft: "8px",
                  filter: "drop-shadow(0 1px 2px rgba(255,255,255,0.3))",
                }}
              />
            </Link>
          </div>
          {/* Hamburger Menu Button (Mobile) */}
          <button
            className="btn btn-link d-lg-none ms-auto"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <IoClose className="fs-4 text-light" />
            ) : (
              <IoMenu className="fs-4 text-light" />
            )}
          </button>

          {/* Navigation Links */}
          <div className={`navbar-links-container ${isMenuOpen ? "show" : ""}`}>
            <ul className="d-flex flex-column flex-lg-row justify-content-end align-items-lg-center gap-2 gap-lg-3 m-0 p-3 p-lg-0 list-unstyled">
              {/* List Your Property - Only for Managers */}
              {isAuthenticated && role === "manager" && (
                <li>
                  <button
                    onClick={handleListProperty}
                    className="btn btn-sm btn-light border-0 fw-bold rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-sm transition-all"
                  >
                    <FaHome /> <span>List Your Property</span>
                  </button>
                </li>
              )}
              {/* Call Us Button */}
              <li>
                <a
                  href="#"
                  className="btn btn-sm btn-light border-0 fw-bold rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-sm transition-all"
                >
                  <FaPhoneAlt /> <span>Call Us</span>
                </a>
              </li>
              {/* Menu Dropdown - Authenticated Users */}
              {isAuthenticated && (
                <li className="position-relative ms-lg-2">
                  <button
                    onClick={toggleDropdown}
                    className="btn btn-sm btn-white bg-white border fw-bold rounded-pill px-2 py-1 d-flex align-items-center gap-2 shadow-sm transition-all"
                    style={{ border: "1px solid #dee2e6 !important" }}
                  >
                    <div className="bg-primary bg-opacity-10 rounded-circle p-1 d-flex align-items-center justify-content-center" style={{ width: '30px', height: '30px' }}>
                      <FaUser className="text-primary small" size={14} />
                    </div>
                    <span className="me-1">Menu</span>
                  </button>
                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div 
                      className="position-absolute bg-white border-0 rounded-4 shadow-lg p-3 mt-2 animate__animated animate__fadeIn"
                      style={{ width: "240px", right: 0, zIndex: 9999 }}
                    >
                      <ul className="list-unstyled m-0 p-0 text-start">
                        {/* Account Section */}
                        <li className="fw-bold px-2 mb-2 xsmall text-uppercase text-muted" style={{ letterSpacing: '1px', fontSize: '10px' }}>Personal</li>
                        <li>
                          <Link
                            to="/account"
                            className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            <FaUserCircle className="text-muted" /> My Account
                          </Link>
                        </li>
                        
                        {/* My Bookings Section - Only for guests */}
                        {role === "guest" && (
                          <>
                            <li>
                              <Link
                                to="/account?tab=bookings"
                                className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                <FaCalendarAlt className="text-muted" /> My Bookings
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/account?tab=loyalty"
                                className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                <FaCalendarAlt className="text-muted" /> Loyalty Points
                              </Link>
                            </li>
                          </>
                        )}
                        
                        {/* Manager Section */}
                        {role === "manager" && (
                          <>
                            <li className="fw-bold px-2 mt-3 mb-2 xsmall text-uppercase text-muted" style={{ letterSpacing: '1px', fontSize: '10px' }}>Management</li>
                            <li>
                              <Link
                                to="/manager"
                                className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                <FaConciergeBell className="text-muted" /> Hotel Dashboard
                              </Link>
                            </li>
                          </>
                        )}
                        
                        {/* Admin Section */}
                        {role === "admin" && (
                          <>
                            <li className="fw-bold px-2 mt-3 mb-2 xsmall text-uppercase text-muted" style={{ letterSpacing: '1px', fontSize: '10px' }}>System</li>
                            <li>
                              <Link
                                to="/admin"
                                className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                <FaCog /> Admin Dashboard
                              </Link>
                            </li>
                          </>
                        )}
                        
                        <hr className="my-2 opacity-50" />
                        <li>
                          <a
                            href="#"
                            className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3"
                          >
                            <FaQuestionCircle className="text-muted" /> Help Center
                          </a>
                        </li>
                        <li>
                          <button
                            onClick={handleLogout}
                            className="dropdown-item d-flex align-items-center gap-2 py-2 px-2 rounded-3 text-danger fw-bold mt-1"
                          >
                            <FaSignOutAlt /> Logout
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </li>
              )}

              {/* Login/Sign Up Button - Unauthenticated Users */}
              {!isAuthenticated && (
                <li>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="btn btn-sm btn-light border-0 fw-bold rounded-pill px-4 py-2 shadow-sm transition-all"
                  >
                    <FaUser /> <span>Login/Sign Up</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
