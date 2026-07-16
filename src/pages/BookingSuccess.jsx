import React from 'react';
import { Check } from 'lucide-react';
import TicketPass from '../components/TicketPass';

const BookingSuccess = ({ booking, onBackToHome }) => {
  return (
    <div className="success-container">
      <div className="success-icon-badge">
        <Check size={36} strokeWidth={3} />
      </div>
      
      <h1 className="success-title">Order Confirmed!</h1>
      <p className="success-subtitle">
        Your seat reservation was successful. Below is your official entrance pass.
      </p>

      {/* Ticket Pass UI component */}
      <TicketPass booking={booking} onBackToHome={onBackToHome} />
    </div>
  );
};

export default BookingSuccess;
