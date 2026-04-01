import React from "react";

const HotelDescription = ({ description }) => {
  return (
    <section className="mb-5">
      <h4 className="fw-bold mb-4">About this property</h4>
      <p className="text-secondary lh-lg" style={{ fontSize: "1.1rem" }}>
        {description || "Experience unparalleled luxury and comfort at this premier destination. Located in the heart of the city, our property offers world-class amenities, breathtaking views, and exceptional service tailored to make your stay unforgettable."}
      </p>
    </section>
  );
};

export default HotelDescription;