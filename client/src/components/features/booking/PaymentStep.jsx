import React from 'react';
import { 
  FaArrowLeft, FaUtensils, FaPlaneDeparture, FaGift, 
  FaCreditCard, FaMobileAlt, FaUniversity, FaShieldAlt 
} from 'react-icons/fa';

const PaymentStep = ({ 
  onBack, extras, setExtras, role, redemptionPointsBalance, 
  redemptionPointsUsed, redemptionError, onRedemptionChange,
  selectedPaymentMethod, setSelectedPaymentMethod, setFormErrors,
  currentUser, paymentFormData, setPaymentFormData, formErrors, onConfirm, totalAmount
}) => {
  return (
    <div className="animate__animated animate__fadeIn">
      <div className="mb-4 d-flex align-items-center gap-3">
        <button onClick={onBack} className="btn btn-light rounded-circle p-2" style={{ width: '40px', height: '40px' }}>
          <FaArrowLeft />
        </button>
        <div>
          <h2 className="fw-bold text-dark mb-0">Payment & Extras</h2>
          <p className="text-muted mb-0">Customize your stay and complete your secure payment.</p>
        </div>
      </div>

      {/* Extras Section */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
        <h5 className="fw-bold mb-4">Enhance Your Stay</h5>
        <div className="row g-3">
          <div className="col-md-6">
            <div className={`card border-2 rounded-4 p-3 cursor-pointer transition-all ${extras.breakfast ? 'border-primary bg-primary bg-opacity-10' : 'border-light'}`}
                 onClick={() => setExtras(prev => ({...prev, breakfast: !prev.breakfast}))}>
              <div className="d-flex justify-content-between align-items-center">
                <FaUtensils className={extras.breakfast ? 'text-primary' : 'text-muted'} />
                <div className="form-check form-switch mb-0"><input className="form-check-input" type="checkbox" checked={extras.breakfast} readOnly /></div>
              </div>
              <div className="fw-bold mt-2">Daily Breakfast</div>
              <small className="text-muted">₹500 / day / room</small>
            </div>
          </div>
          <div className="col-md-6">
            <div className={`card border-2 rounded-4 p-3 cursor-pointer transition-all ${extras.airportPickup ? 'border-primary bg-primary bg-opacity-10' : 'border-light'}`}
                 onClick={() => setExtras(prev => ({...prev, airportPickup: !prev.airportPickup}))}>
              <div className="d-flex justify-content-between align-items-center">
                <FaPlaneDeparture className={extras.airportPickup ? 'text-primary' : 'text-muted'} />
                <div className="form-check form-switch mb-0"><input className="form-check-input" type="checkbox" checked={extras.airportPickup} readOnly /></div>
              </div>
              <div className="fw-bold mt-2">Airport Pickup</div>
              <small className="text-muted">₹1,200 fixed</small>
            </div>
          </div>
        </div>
      </div>

      {/* Redemption Section */}
      {role === 'guest' && redemptionPointsBalance > 0 && (
        <div className="bg-warning bg-opacity-10 border border-warning border-opacity-25 rounded-4 p-4 mb-4">
          <div className="d-flex align-items-center gap-3 mb-3">
            <FaGift className="text-warning fs-4" />
            <div>
              <h6 className="fw-bold mb-0">Redeem Loyalty Points</h6>
              <small className="text-muted">Available: {redemptionPointsBalance} points (1 point = ₹1)</small>
            </div>
          </div>
          <div className="input-group">
            <input 
              type="number" className={`form-control border-0 bg-white rounded-start-3 ${redemptionError ? 'is-invalid' : ''}`}
              placeholder="Enter points (max 500)" value={redemptionPointsUsed || ''}
              onChange={(e) => onRedemptionChange(e.target.value)}
            />
            <span className="input-group-text border-0 bg-white text-success fw-bold rounded-end-3">-₹{redemptionPointsUsed}</span>
          </div>
          {redemptionError && <div className="text-danger small mt-1">{redemptionError}</div>}
        </div>
      )}

      {/* Payment Methods */}
      <div className="card border-0 shadow-sm rounded-4 p-4">
        <h5 className="fw-bold mb-4">Payment Method</h5>
        <div className="row g-3 mb-4">
          {[
            { id: 'card', name: 'Card', icon: <FaCreditCard /> },
            { id: 'upi', name: 'UPI', icon: <FaMobileAlt /> },
            { id: 'bank', name: 'Bank', icon: <FaUniversity /> }
          ].map(method => (
            <div key={method.id} className="col-4">
              <button 
                className={`btn w-100 py-3 rounded-3 border-2 d-flex flex-column align-items-center gap-2 transition-all ${selectedPaymentMethod === method.id ? 'btn-primary border-primary shadow' : 'btn-outline-light text-dark border-light'}`}
                onClick={() => {
                  setSelectedPaymentMethod(method.id);
                  setFormErrors({});
                  if (method.id === 'upi' && currentUser && !paymentFormData.phoneNumber) {
                    setPaymentFormData(prev => ({ ...prev, phoneNumber: (currentUser.contactNumber || '').replace(/\D/g, '').slice(-10) }));
                  }
                  if (method.id === 'card' && currentUser && !paymentFormData.cardHolder) {
                    setPaymentFormData(prev => ({ ...prev, cardHolder: currentUser.name || '' }));
                  }
                }}
              >
                {method.icon} <span className="small fw-bold">{method.name}</span>
              </button>
            </div>
          ))}
        </div>

        {selectedPaymentMethod === 'card' && (
          <div className="animate__animated animate__fadeIn">
            <div className="row g-3">
              <div className="col-12">
                <label className="small fw-bold text-muted mb-2">Card Number (16 Digits)</label>
                <input 
                  type="text" 
                  className={`form-control bg-light border-0 ${formErrors.cardNumber ? 'is-invalid' : ''}`} 
                  placeholder="0000 0000 0000 0000" 
                  maxLength="16"
                  value={paymentFormData.cardNumber}
                  onChange={(e) => setPaymentFormData({...paymentFormData, cardNumber: e.target.value.replace(/\D/g, '')})}
                />
                {formErrors.cardNumber && <div className="text-danger small mt-1">{formErrors.cardNumber}</div>}
              </div>
              <div className="col-12">
                <div className="form-floating">
                  <input type="text" className={`form-control bg-light border-0 ${formErrors.cardHolder ? 'is-invalid' : ''}`} placeholder="Name" value={paymentFormData.cardHolder} onChange={(e) => setPaymentFormData({...paymentFormData, cardHolder: e.target.value})} />
                  <label>Cardholder Name</label>
                </div>
              </div>
              <div className="col-8">
                <label className="small fw-bold text-muted mb-2">Expiry Date</label>
                <input type="text" className={`form-control bg-light border-0 ${formErrors.expiryDate ? 'is-invalid' : ''}`} placeholder="MM/YY" value={paymentFormData.expiryDate} onChange={(e) => setPaymentFormData({...paymentFormData, expiryDate: e.target.value})} maxLength="5" />
              </div>
              <div className="col-4">
                <div className="form-floating mt-4">
                  <input type="password" className={`form-control bg-light border-0 ${formErrors.cvv ? 'is-invalid' : ''}`} placeholder="CVV" value={paymentFormData.cvv} onChange={(e) => setPaymentFormData({...paymentFormData, cvv: e.target.value})} maxLength="4" />
                  <label>CVV</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedPaymentMethod === 'upi' && (
          <div className="animate__animated animate__fadeIn">
            <div className="form-floating mb-3">
              <input type="tel" className={`form-control bg-light border-0 ${formErrors.phoneNumber ? 'is-invalid' : ''}`} placeholder="Phone" value={paymentFormData.phoneNumber} onChange={(e) => setPaymentFormData({...paymentFormData, phoneNumber: e.target.value})} />
              <label>UPI Linked Phone Number</label>
              {formErrors.phoneNumber && <div className="invalid-feedback d-block">{formErrors.phoneNumber}</div>}
            </div>
            <div className="alert alert-info small border-0 rounded-3"><FaShieldAlt className="me-2" /> You will receive a payment request on your UPI app.</div>
          </div>
        )}

        <button 
          className="btn btn-primary btn-lg w-100 py-3 fw-bold rounded-pill mt-4 shadow-sm"
          onClick={onConfirm}
          disabled={!selectedPaymentMethod}
        >
          Confirm & Pay ₹{totalAmount.toLocaleString()}
        </button>
        <p className="text-center text-muted small mt-3 mb-0"><FaShieldAlt className="text-success me-1" /> Secure 256-bit SSL Encrypted Payment</p>
      </div>
    </div>
  );
};

export default PaymentStep;