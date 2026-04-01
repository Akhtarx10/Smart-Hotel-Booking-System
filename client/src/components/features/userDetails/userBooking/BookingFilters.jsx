import React from 'react';

const BookingFilters = ({ activeFilter, setActiveTab }) => {
  const filters = ['upcoming', 'past', 'cancelled', 'all'];
  
  return (
    <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
      {filters.map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`btn rounded-pill px-4 py-2 fw-bold text-capitalize transition-all ${activeFilter === tab ? 'btn-primary shadow-sm' : 'btn-light text-muted border-0'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default BookingFilters;