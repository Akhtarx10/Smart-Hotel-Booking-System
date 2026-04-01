import { FaCheckCircle, FaTimesCircle, FaHourglassHalf } from "react-icons/fa";

/**
 * Formats a date string into a human-readable format.
 * @param {string | Date} dateInput - The date string or Date object to format.
 * @param {object} options - Options for toLocaleDateString.
 * @returns {string} The formatted date string.
 */
export const formatDate = (dateInput, options = { year: 'numeric', month: 'short', day: 'numeric' }) => {
  if (!dateInput) return "N/A";
  const date = new Date(dateInput);
  return date.toLocaleDateString('en-US', options);
};

/**
 * Formats an ID string by taking the last `length` characters and converting to uppercase.
 * @param {string} id - The ID string to format.
 * @param {number} length - The number of characters to display from the end of the ID.
 * @returns {string} The formatted ID string.
 */
export const formatId = (id, length = 8) => {
  if (!id) return "N/A";
  return String(id).slice(-length).toUpperCase();
};

/**
 * Formats a number as a currency string (Indian Rupees).
 * @param {number} amount - The amount to format.
 * @returns {string} The formatted currency string.
 */
export const formatCurrency = (amount) => {
  if (typeof amount !== 'number' || isNaN(amount)) return "---";
  return `₹${amount.toLocaleString('en-IN')}`;
};

/**
 * Formats a number as a currency string (Indian Rupees) with a 'L' suffix for lakhs.
 * @param {number} amount - The amount to format.
 * @returns {string} The formatted currency string.
 */
export const formatRevenue = (amount) => {
  if (typeof amount !== 'number' || isNaN(amount)) return "---";
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
};

/**
 * Returns a Bootstrap badge for a given status.
 * @param {string} status - The status string (e.g., "confirmed", "pending", "cancelled").
 * @returns {JSX.Element} A React span element with Bootstrap badge classes.
 */
export const getStatusBadge = (status) => {
  const s = status?.toLowerCase();
  const STATUS_CONFIG = {
    confirmed: { color: "success", icon: <FaCheckCircle className="me-1" /> },
    completed: { color: "success", icon: <FaCheckCircle className="me-1" /> },
    cancelled: { color: "danger", icon: <FaTimesCircle className="me-1" /> },
    pending: { color: "warning", icon: <FaHourglassHalf className="me-1" /> },
  };
  const config = STATUS_CONFIG[s] || { color: "secondary", icon: null };

  return (
    <span className={`badge bg-${config.color} bg-opacity-10 text-${config.color} fw-bold px-3 py-2 rounded-pill border border-${config.color} border-opacity-25`}>
      {config.icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};