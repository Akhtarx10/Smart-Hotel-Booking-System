import { FaMapMarkerAlt, FaCheckCircle, FaShieldAlt } from "react-icons/fa";

const HotelHighlights = () => {
  return (
    <div className="row g-4 mb-5">
      <div className="col-md-4">
        <div className="d-flex gap-3 align-items-start">
          <div className="text-primary fs-3"><FaCheckCircle /></div>
          <div>
            <h6 className="fw-bold mb-1">Self check-in</h6>
            <p className="text-muted small mb-0">Check yourself in with the smart lock.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="d-flex gap-3 align-items-start">
          <div className="text-primary fs-3"><FaMapMarkerAlt /></div>
          <div>
            <h6 className="fw-bold mb-1">Great location</h6>
            <p className="text-muted small mb-0">95% of recent guests gave the location a 5-star rating.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="d-flex gap-3 align-items-start">
          <div className="text-primary fs-3"><FaShieldAlt /></div>
          <div>
            <h6 className="fw-bold mb-1">Free cancellation</h6>
            <p className="text-muted small mb-0">Flexible booking for your peace of mind.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelHighlights;