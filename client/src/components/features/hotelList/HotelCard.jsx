  import React from "react";
  import { useNavigate } from "react-router-dom";
  import HotelCardImage from "./hotelCard/HotelCardImage";
  import HotelCardInfo from "./hotelCard/HotelCardInfo";
  import HotelCardPricing from "./hotelCard/HotelCardPricing";

  const HotelCard = ({ hotel }) => {
    const navigate = useNavigate();

    const handleViewDeal = () => {
      try {
        navigate(`/hotel/${hotel._id || hotel.id}`);

      } catch (error) {
        console.error("Navigation Error:", error);
      }
    };

    return (
      <div 
        className="card mb-4 border shadow-sm rounded-4 overflow-hidden animate__animated animate__fadeIn"
        style={{ 
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          zIndex: 1
        }}
        onClick={handleViewDeal}
      >
        <div className="row g-0">
          <HotelCardImage 
            image={hotel.image} 
            name={hotel.name} 
            availableRoomsCount={hotel.availableRoomsCount} 
          />

          <HotelCardInfo 
            {...hotel}
          />

          <HotelCardPricing 
            offer={hotel.offer}
            availableRoomsCount={hotel.availableRoomsCount}
            minPrice={hotel.minPrice}
            onViewDeal={handleViewDeal}
          />
        </div>
      </div>
    );
  };

  export default HotelCard;