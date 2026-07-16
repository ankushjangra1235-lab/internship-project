import React from 'react';
import { Calendar, Clock, Ticket, User, Mail, DollarSign, Printer, ArrowLeft } from 'lucide-react';

const TicketPass = ({ booking, onBackToHome }) => {
  const { eventId, seats, totalPrice, customerName, customerEmail, bookingId } = booking;
  const { title, category, image, date, time } = eventId;

  // Format date
  const formatDate = (dateStr) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ width: '100%' }}>
      <div className="ticket-wrapper">
        <div className="ticket-pass">
          {/* Top section: Event Details */}
          <div className="ticket-top">
            <img src={image} alt={title} className="ticket-poster-img" />
            <div className="ticket-details">
              <span className="ticket-category">{category} Pass</span>
              <h2 className="ticket-event-title">{title}</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <Ticket size={14} style={{ color: 'var(--accent-color)' }} />
                <span>ID: {bookingId}</span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="ticket-info-grid">
            <div className="ticket-info-item">
              <span className="ticket-info-label">Attendee</span>
              <span className="ticket-info-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <User size={12} style={{ color: 'var(--accent-color)' }} />
                {customerName}
              </span>
            </div>

            <div className="ticket-info-item">
              <span className="ticket-info-label">Contact</span>
              <span className="ticket-info-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <Mail size={12} style={{ color: 'var(--accent-color)' }} />
                {customerEmail}
              </span>
            </div>

            <div className="ticket-info-item">
              <span className="ticket-info-label">Date & Time</span>
              <span className="ticket-info-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Calendar size={12} style={{ color: 'var(--accent-color)' }} />
                {formatDate(date)}
              </span>
              <span className="ticket-info-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Clock size={12} />
                {time}
              </span>
            </div>

            <div className="ticket-info-item">
              <span className="ticket-info-label">Seats Reserved</span>
              <span className="ticket-info-value" style={{ color: 'var(--accent-color)' }}>
                {seats.join(', ')}
              </span>
            </div>
          </div>

          {/* Dotted Tear Line */}
          <div className="ticket-divider"></div>

          {/* Bottom section: Stub / Barcode */}
          <div className="ticket-bottom">
            <div className="barcode-container">
              <div className="barcode-stripes"></div>
              <span className="barcode-text">{bookingId}</span>
            </div>
            
            <div className="qrcode-box">
              {/* Mock QR Code generator - uses a service or a clean canvas, we'll draw it with basic QR API */}
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${bookingId}`} 
                alt="QR Code" 
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="ticket-actions">
        <button className="action-btn primary" onClick={onBackToHome}>
          <ArrowLeft size={16} />
          Back to Events
        </button>
        <button className="action-btn accent" onClick={handlePrint}>
          <Printer size={16} />
          Print / Save PDF
        </button>
      </div>
    </div>
  );
};

export default TicketPass;
