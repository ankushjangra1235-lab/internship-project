import React, { useState, useEffect } from 'react';
import { Calendar, Clock, DollarSign, ArrowLeft } from 'lucide-react';
import { mockEvents } from '../data/mockEvents';
import SeatMap from '../components/SeatMap';

const EventDetail = ({ eventId, onBack, onBookingSuccess }) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get the base event details from static mock list
    const baseEvent = mockEvents.find(e => e._id === eventId);
    
    if (baseEvent) {
      // 2. Read existing session bookings from browser localStorage
      const localBookingsStr = localStorage.getItem('showpass_bookings');
      const localBookings = localBookingsStr ? JSON.parse(localBookingsStr) : [];
      
      // 3. Filter bookings that belong to this specific event
      const eventBookings = localBookings.filter(b => b.eventId === eventId);
      
      // 4. Extract and collect all booked seats
      const sessionBookedSeats = eventBookings.reduce((acc, b) => [...acc, ...b.seats], []);
      
      // 5. Merge pre-seeded booked seats with user-made bookings (ensuring no duplicates)
      const mergedBookedSeats = Array.from(new Set([...baseEvent.bookedSeats, ...sessionBookedSeats]));
      
      // 6. Set the merged event object to state
      setEvent({
        ...baseEvent,
        bookedSeats: mergedBookedSeats
      });
    }
    
    setLoading(false);
  }, [eventId]);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-secondary)' }}>Loading event configuration...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 0' }}>
        <h3 style={{ color: '#ef4444' }}>Event Not Found</h3>
        <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>The event you requested could not be loaded.</p>
        <button className="submit-btn" onClick={onBack} style={{ width: 'auto', padding: '0.6rem 1.5rem' }}>
          Back to Events
        </button>
      </div>
    );
  }

  const { title, description, category, image, date, time, price } = event;

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div>
      {/* Back navigation */}
      <button className="detail-back-btn" onClick={onBack} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <div className="detail-layout">
        {/* Left Side: Event Poster & Sidebar Info */}
        <div className="detail-sidebar">
          <div className="detail-poster-card glass-panel">
            <img src={image} alt={title} className="detail-poster-img" />
          </div>
          
          <div className="detail-info-card glass-panel">
            <h4 className="detail-info-title">Ticketing Terms</h4>
            <p className="detail-info-text" style={{ marginBottom: '0.75rem' }}>
              All purchases are final. Please double-check seat selections before checkout.
            </p>
            <p className="detail-info-text">
              Tickets are dynamic digital passes that will be generated instantly and can be printed or saved locally.
            </p>
          </div>
        </div>

        {/* Right Side: Event Details & Seat Selector */}
        <div className="detail-main">
          <div className="detail-header-section">
            <div className="detail-badges">
              <span className="event-category-badge" style={{ position: 'static' }}>{category}</span>
            </div>
            <h1 className="detail-title">{title}</h1>
            
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} style={{ color: 'var(--accent-color)' }} />
                {formatDate(date)}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={16} style={{ color: 'var(--accent-color)' }} />
                {time}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <DollarSign size={16} style={{ color: 'var(--accent-color)' }} />
                ${price} / seat
              </span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', lineHeight: 1.6 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>About this Event</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{description}</p>
          </div>

          {/* Seat Map component */}
          <SeatMap event={event} onBookingSuccess={onBookingSuccess} />
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
