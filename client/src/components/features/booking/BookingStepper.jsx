import React from 'react';
import { FaCheck } from 'react-icons/fa';

const BookingStepper = ({ currentStep, steps }) => {
  return (
    <div className="bg-light border-bottom py-4 mb-5 sticky-top" style={{ top: '70px', zIndex: 100 }}>
      <div className="container">
        <div className="d-flex justify-content-between position-relative" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="position-absolute top-50 start-0 translate-middle-y w-100 bg-secondary bg-opacity-25" style={{ height: '2px', zIndex: 0 }}></div>
          <div className="position-absolute top-50 start-0 translate-middle-y bg-primary transition-all" style={{ height: '2px', width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`, zIndex: 1 }}></div>
          
          {steps.map((step) => (
            <div key={step.id} className="text-center position-relative" style={{ zIndex: 2 }}>
              <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 transition-all ${
                currentStep >= step.id ? 'bg-primary text-white shadow' : 'bg-white text-muted border'
              }`} style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                {currentStep > step.id ? <FaCheck size={14} /> : step.id}
              </div>
              <span className={`small fw-bold ${currentStep >= step.id ? 'text-dark' : 'text-muted'}`}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingStepper;