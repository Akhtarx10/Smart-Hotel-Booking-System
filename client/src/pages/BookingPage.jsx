
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { createBooking } from "../redux/bookingSlice";
import { createPayment } from "../redux/paymentSlice";
import { selectAllHotels, fetchHotelById } from "../redux/hotelSlice";
import { selectRoomsByHotel, fetchRoomsByHotel } from "../redux/roomSlice";
import { fetchUserLoyalty, selectRedemptionPoints } from "../redux/loyaltySlice";
import BookingForm from "../components/features/booking/BookingForm";
import BookingStepper from "../components/features/booking/BookingStepper";
import BookingSummarySidebar from "../components/features/booking/BookingSummarySidebar";
import PaymentStep from "../components/features/booking/PaymentStep";
import ProcessingStep from "../components/features/booking/ProcessingStep";
import NavBar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";
import { FaCheck, FaUserFriends, FaCreditCard, FaClipboardCheck } from "react-icons/fa";

const BookingPage = () => {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const allHotels = useSelector(selectAllHotels);
  const roomsByHotel = useSelector((state) => selectRoomsByHotel(state, hotelId));
  const auth = useSelector((state) => state.auth || {});
  const currentUser = auth.user;
  const role = (currentUser?.role || currentUser?.Role || 'guest').toLowerCase();
  const isAuthenticated = auth.isAuthenticated;
  const redemptionPointsBalance = useSelector(selectRedemptionPoints);

  const [hotel, setHotel] = useState(null);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingSummary, setBookingSummary] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [redemptionPointsUsed, setRedemptionPointsUsed] = useState(0);
  const [currentStep, setCurrentStep] = useState(2); // Start at Step 2 (Guest Details)
  const [extras, setExtras] = useState({
    breakfast: false,
    airportPickup: false
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentFormData, setPaymentFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    phoneNumber: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [redemptionError, setRedemptionError] = useState('');

  const steps = [
    { id: 1, label: "Select Room", icon: <FaCheck /> },
    { id: 2, label: "Guest Details", icon: <FaUserFriends /> },
    { id: 3, label: "Payment & Extras", icon: <FaCreditCard /> },
    { id: 4, label: "Confirmation", icon: <FaClipboardCheck /> },
  ];

  // Ensure data is fetched if missing (e.g., on page refresh)
  useEffect(() => {
    if (hotelId) dispatch(fetchHotelById(hotelId));
    if (hotelId) dispatch(fetchRoomsByHotel(hotelId));
  }, [dispatch, hotelId]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUserLoyalty());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!isAuthenticated) {
      navigate("/login", { 
        state: { redirectTo: `/booking/${hotelId}/${roomId}`, message: "Please login to book a hotel" } 
      });
    }
  }, [isAuthenticated, hotelId, roomId, navigate]);

  useEffect(() => {
    const foundHotel = allHotels.find((h) => String(h._id || h.id) === String(hotelId));
    const foundRoom = roomsByHotel.find((r) => String(r._id || r.id) === String(roomId));

    if (foundHotel && foundRoom) {
      setHotel(foundHotel);
      setRoom(foundRoom);
      setLoading(false);
    } else if (allHotels.length > 0 && roomsByHotel.length > 0 && currentStep < 3) {
      // Data is loaded but specific IDs not found - only redirect if still in selection phase.
      // Once payment starts (Step 3+), we rely on the local 'hotel' and 'room' state.
      navigate("/error", {
        state: { message: "The room or hotel you are trying to book is no longer available." },
      });
    }
  }, [hotelId, roomId, allHotels, roomsByHotel, navigate, currentStep]);

  const priceCalculation = useMemo(() => {
    if (!room) return { base: 0, tax: 0, total: 0 };
    const nights = bookingSummary?.nights || 1;
    const numberOfRooms = bookingSummary?.numberOfRooms || 1;
    const base = (room.price ?? room.Price ?? 0) * nights * numberOfRooms;
    const tax = base * 0.12;
    
    const extrasTotal = (extras.breakfast ? 500 * nights * numberOfRooms : 0) + 
                        (extras.airportPickup ? 1200 : 0);
    
    const redemptionDiscount = redemptionPointsUsed;
    const total = base + tax + extrasTotal - redemptionDiscount;
    return { base, tax, total: total > 0 ? total : 0, numberOfRooms, nights, redemptionDiscount, extrasTotal };
  }, [room, bookingSummary, redemptionPointsUsed, extras]);

  const handleFormSubmit = useCallback((formData) => {
    setBookingSummary(formData);
    if (formData.isDraft === false) {
      setCurrentStep(3);
    }
  }, []);

  const handleRedemptionChange = useCallback((points) => {
    setRedemptionPointsUsed(points);
  }, []);

  const handleRedemptionUIChange = (val) => {
    const points = parseInt(val) || 0;
    if (points > 500) setRedemptionError('Max 500 points');
    else if (points > redemptionPointsBalance) setRedemptionError('Insufficient balance');
    else { 
      setRedemptionError(''); 
      handleRedemptionChange(points); 
    }
  };

  const validatePaymentForm = () => {
    const errors = {};
    if (selectedPaymentMethod === 'card') {
      if (!paymentFormData.cardNumber || paymentFormData.cardNumber.replace(/\s/g, '').length < 13) errors.cardNumber = 'Valid card number required';
      if (!paymentFormData.cardHolder) errors.cardHolder = 'Cardholder name required';
      if (!paymentFormData.expiryDate || !/^\d{2}\/\d{2}$/.test(paymentFormData.expiryDate)) errors.expiryDate = 'Expiry date (MM/YY) required';
      if (!paymentFormData.cvv || paymentFormData.cvv.length < 3) errors.cvv = 'Valid CVV required';
    } else if (selectedPaymentMethod === 'upi') {
      const cleanPhone = (paymentFormData.phoneNumber || '').replace(/\D/g, '');
      if (!cleanPhone || cleanPhone.length !== 10) errors.phoneNumber = '10-digit phone number required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePaymentConfirm = useCallback(async (paymentData = {}) => {
    if (!validatePaymentForm() || isProcessing) return;

    if (!bookingSummary || !room || !hotel) {
      navigate("/error", { state: { message: "Booking session expired. Please restart the booking process." } });
      return;
    }

    try {
      setIsProcessing(true);
      setCurrentStep(4);

      // Use data from parameters (passed from PaymentModal) or fallback to component state
      const { redemptionPoints, extras: updatedExtras } = paymentData;
      const finalRedemptionPoints = redemptionPoints !== undefined ? redemptionPoints : redemptionPointsUsed;
      const finalExtras = updatedExtras || extras;

      const userId = currentUser?._id || currentUser?.id;

      // Recalculate totals internally to ensure API accuracy regardless of render cycles
      const nights = bookingSummary.nights || 1;
      const numRooms = bookingSummary.numberOfRooms || 1;
      const basePrice = (room.price ?? room.Price ?? 0) * nights * numRooms;
      const tax = basePrice * 0.12;
      const finalExtrasAmount = (finalExtras.breakfast ? 500 * nights * numRooms : 0) + (finalExtras.airportPickup ? 1200 : 0);
      const finalTotal = Math.max(0, basePrice + tax + finalExtrasAmount - finalRedemptionPoints);

      const checkInDate = bookingSummary.checkIn instanceof Date 
        ? bookingSummary.checkIn.toISOString() 
        : String(bookingSummary.checkIn);
      const checkOutDate = bookingSummary.checkOut instanceof Date 
        ? bookingSummary.checkOut.toISOString() 
        : String(bookingSummary.checkOut);

      const selectedExtras = Object.entries(finalExtras)
        .filter(([_, enabled]) => enabled)
        .map(([name, _]) => name);

      const newBooking = {
        roomId: room._id || room.id,
        hotelId: hotel._id || hotel.id,
        numberOfRooms: bookingSummary.numberOfRooms || 1,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        checkInTime: bookingSummary.checkInTime || '14:00',
        checkOutTime: bookingSummary.checkOutTime || '11:00',
        redemptionPointsUsed: finalRedemptionPoints,
        redemptionDiscountAmount: finalRedemptionPoints, // Standardized 1:1 ratio
        extras: selectedExtras,
        extrasAmount: finalExtrasAmount
      };

      const bookingResult = await dispatch(createBooking(newBooking)).unwrap();
      // Slice returns response.data.data, so bookingResult IS the booking object
      const savedBookingId = bookingResult?._id || bookingResult?.id || bookingResult?._id;
      if (!savedBookingId) throw new Error("Failed to retrieve booking ID from server.");

      const paymentMethodNames = {
        'card': 'Credit/Debit Card',
        'bank': 'Bank Transfer',
        'upi': 'UPI',
        'netbanking': 'Net Banking'
      };
      const paymentMethodName = paymentMethodNames[selectedPaymentMethod] || 'Credit/Debit Card';
      
      const paymentResult = await dispatch(createPayment({
        bookingId: savedBookingId,
        userId: userId, // Backend uses req.user.id, but we pass this for consistency
        amount: finalTotal,
        status: 'paid',
        paymentMethod: paymentMethodName
      })).unwrap();

      const savedPaymentId = paymentResult?._id || paymentResult?.id || paymentResult?.data?._id;

      // Refresh loyalty points after successful payment
      if (isAuthenticated) {
        dispatch(fetchUserLoyalty());
      }

      // Navigate to Success Page with all required data
      navigate("/booking-success", {
        replace: true,
        state: {
          bookingData: {
            bookingId: String(savedBookingId || ''),
            paymentId: String(savedPaymentId || 'N/A'),
            hotelName: hotel?.name || 'Hotel',
            roomType: room?.type || 'Room',
            userName: (currentUser?.name || currentUser?.Name || `${currentUser?.firstName || ''} ${currentUser?.lastName || ''}`).trim() || 'Guest',
            userEmail: currentUser?.email,
            checkInDate: checkInDate,
            checkOutDate: checkOutDate,
            checkInTime: bookingSummary.checkInTime || '14:00',
            checkOutTime: bookingSummary.checkOutTime || '11:00',
            nights: bookingSummary.nights || 1,
            numberOfRooms: bookingSummary.numberOfRooms || 1,
            totalAmount: finalTotal,
            pointsEarned: paymentResult.pointsEarned || Math.floor(finalTotal * 0.1),
            redemptionPointsUsed: finalRedemptionPoints,
            redemptionDiscount: finalRedemptionPoints
          }
        }
      });
    } catch (error) {
      console.error("Post-payment processing failed:", error);
      setIsProcessing(false);
      setCurrentStep(3); // Go back so they can try again or see the error
      const errorMsg = error?.message || (typeof error === 'string' ? error : "We encountered an issue finalizing your booking.");
      navigate("/error", { state: { message: errorMsg } });
    }
  }, [bookingSummary, isProcessing, hotel, room, currentUser, dispatch, navigate, selectedPaymentMethod, redemptionPointsUsed, extras, isAuthenticated, paymentFormData]);

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="bg-white min-vh-100">
      <NavBar />
      
      <BookingStepper currentStep={currentStep} steps={steps} />

      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-8">
            {currentStep === 2 && (
              <div className="animate__animated animate__fadeIn">
                <div className="mb-4">
                  <h2 className="fw-bold text-dark">Guest Information</h2>
                  <p className="text-muted">Please provide the details of the primary guest and any additional travelers.</p>
                </div>
                <BookingForm
                  hotel={hotel}
                  room={room}
                  user={{
                    ...currentUser, 
                    name: currentUser?.name || currentUser?.Name, 
                    email: currentUser?.email || currentUser?.Email,
                    phone: currentUser?.contactNumber || currentUser?.ContactNumber || currentUser?.phone
                  }}
                  initialEmail={currentUser?.email || currentUser?.Email}
                  onSubmit={handleFormSubmit}
                />
              </div>
            )}

            {currentStep === 3 && (
              <PaymentStep
                onBack={() => setCurrentStep(2)}
                extras={extras}
                setExtras={setExtras}
                role={role}
                redemptionPointsBalance={redemptionPointsBalance}
                redemptionPointsUsed={redemptionPointsUsed}
                redemptionError={redemptionError}
                onRedemptionChange={handleRedemptionUIChange}
                selectedPaymentMethod={selectedPaymentMethod}
                setSelectedPaymentMethod={setSelectedPaymentMethod}
                setFormErrors={setFormErrors}
                currentUser={currentUser}
                paymentFormData={paymentFormData}
                setPaymentFormData={setPaymentFormData}
                formErrors={formErrors}
                onConfirm={handlePaymentConfirm}
                totalAmount={priceCalculation.total}
              />
            )}

            {currentStep === 4 && <ProcessingStep hotelName={hotel?.name} />}
          </div>

          <div className="col-lg-4">
            <BookingSummarySidebar
              hotel={hotel}
              room={room}
              bookingSummary={bookingSummary}
              priceCalculation={priceCalculation}
              redemptionPointsUsed={redemptionPointsUsed}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingPage;
