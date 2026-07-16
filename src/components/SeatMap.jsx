import React, { useState } from 'react';
import { User, Mail, ShieldAlert } from 'lucide-react';

const SeatMap = ({ event, onBookingSuccess }) => {
  const { _id, title, category, image, date, time, price, rows = 6, seatsPerRow = 8, bookedSeats = [] } = event;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const rowLetters = 'ABCDEFGHJKLMNOPQRSTUVWXYZ';

  // Calculate pricing
  const seatPrice = price;
  const ticketSubtotal = selectedSeats.length * seatPrice;
  const serviceFee = selectedSeats.length > 0 ? selectedSeats.length * 1.5 : 0; // $1.50 fee per seat
  const totalAmount = ticketSubtotal + serviceFee;

  // Handle seat clicks
  const handleSeatClick = (rowLetter, seatNumber) => {
    const seatId = `${rowLetter}-${seatNumber}`;
    
    // If the seat is already booked, do nothing
    if (bookedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      // Remove if already selected
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      // Add if not selected
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  // Submit booking to localStorage (Mocking Backend database)
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setError('');

    if (selectedSeats.length === 0) {
      setError('Please select at least one seat to book.');
      return;
    }
    if (!customerName.trim() || !customerEmail.trim()) {
      setError('Please fill in your name and email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate network latency (looks professional in demos!)
    setTimeout(() => {
      try {
        // 1. Get existing bookings
        const localBookingsStr = localStorage.getItem('showpass_bookings');
        const localBookings = localBookingsStr ? JSON.parse(localBookingsStr) : [];

        // 2. Double check if any selected seat is already booked in localStorage
        const eventBookings = localBookings.filter(b => b.eventId === _id);
        const bookedSessionSeats = eventBookings.reduce((acc, b) => [...acc, ...b.seats], []);
        const alreadyBookedList = [...bookedSeats, ...bookedSessionSeats];

        const isDoubleBooked = selectedSeats.some(seat => alreadyBookedList.includes(seat));
        if (isDoubleBooked) {
          throw new Error('One or more of the selected seats were already booked. Please select other seats.');
        }

        // 3. Generate a unique booking ID
        const bookingId = `SP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

        // 4. Create new booking record
        const newBooking = {
          bookingId,
          eventId: _id,
          seats: selectedSeats,
          totalPrice: totalAmount,
          customerName,
          customerEmail,
          bookingDate: new Date().toISOString()
        };

        // 5. Append and Save to localStorage
        localBookings.push(newBooking);
        localStorage.setItem('showpass_bookings', JSON.stringify(localBookings));

        // 6. Trigger success callback with structured response matching previous populated API
        const populatedBooking = {
          ...newBooking,
          eventId: {
            _id,
            title,
            category,
            image,
            date,
            time,
            price
          }
        };

        onBookingSuccess(populatedBooking);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsSubmitting(false);
      }
    }, 1000); // 1-second simulated delay
  };

  // Generate grid UI helper
  const renderGrid = () => {
    const gridRows = [];
    for (let r = 0; r < rows; r++) {
      const rowLetter = rowLetters[r];
      const seatsInRow = [];
      
      for (let s = 1; s <= seatsPerRow; s++) {
        const seatId = `${rowLetter}-${s}`;
        const isBooked = bookedSeats.includes(seatId);
        const isSelected = selectedSeats.includes(seatId);
        
        seatsInRow.push(
          <div
            key={seatId}
            className={`seat-cell ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
            onClick={() => handleSeatClick(rowLetter, s)}
            title={`Seat ${rowLetter}-${s} ($${seatPrice})`}
          >
            {s}
          </div>
        );
      }
      
      gridRows.push(
        <div key={rowLetter} className="seat-row">
          <span className="seat-row-label">{rowLetter}</span>
          {seatsInRow}
          <span className="seat-row-label">{rowLetter}</span>
        </div>
      );
    }
    return gridRows;
  };

  return (
    <div className="booking-section-card glass-panel">
      <h3 className="booking-title">Select Seats</h3>
      
      {/* Screen representation */}
      <div className="screen-container">
        <div className="screen-line"></div>
        <span className="screen-label">Screen This Way</span>
      </div>

      {/* Seat grid */}
      <div className="seat-grid-container">
        <div className="seat-grid">
          {renderGrid()}
        </div>
      </div>

      {/* Legend */}
      <div className="legend-container">
        <div className="legend-item">
          <div className="legend-dot available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot booked"></div>
          <span>Booked</span>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid #ef4444',
          borderRadius: '8px',
          padding: '0.75rem 1rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#fca5a5',
          fontSize: '0.9rem'
        }}>
          <ShieldAlert size={18} style={{ flexShrink: 0 }} />
          <span>{error}</span>
        </div>
      )}

      {/* Booking Checkout Summary and Form */}
      {selectedSeats.length > 0 && (
        <div className="checkout-panel">
          <div className="summary-card">
            <h4 style={{ marginBottom: '1rem', fontWeight: 600 }}>Booking Summary</h4>
            <div className="summary-row">
              <span>Selected Seats:</span>
              <div className="seats-selected-list">
                {selectedSeats.map(seat => (
                  <span key={seat} className="seat-badge">{seat}</span>
                ))}
              </div>
            </div>
            <div className="summary-row">
              <span>Ticket Price:</span>
              <span>${ticketSubtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Convenience Fee (Tax):</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total Price:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <form onSubmit={handleConfirmBooking} className="booking-form">
            <h4 style={{ fontWeight: 600 }}>Contact Details</h4>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  id="name"
                  className="form-input"
                  placeholder="John Doe"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  style={{ width: '100%', paddingLeft: '2.5rem' }}
                />
                <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  placeholder="john@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                  style={{ width: '100%', paddingLeft: '2.5rem' }}
                />
                <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Confirming reservation...' : `Confirm Booking - $${totalAmount.toFixed(2)}`}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SeatMap;
