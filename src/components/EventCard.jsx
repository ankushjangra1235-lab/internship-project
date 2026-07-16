import React from 'react';
import { Calendar, Clock, Tag } from 'lucide-react';

const EventCard = ({ event, onClick }) => {
  const { title, category, image, date, time, price } = event;

  // Format date to a readable string (e.g. "Jul 20, 2026")
  const formatDate = (dateStr) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div className="event-card glass-panel" onClick={onClick}>
      <div className="event-image-container">
        <img src={image} alt={title} className="event-image" />
        <span className="event-category-badge">{category}</span>
      </div>
      
      <div className="event-card-body">
        <h3 className="event-card-title">{title}</h3>
        
        <div className="event-meta-row">
          <Calendar className="event-meta-icon" />
          <span>{formatDate(date)}</span>
        </div>
        
        <div className="event-meta-row">
          <Clock className="event-meta-icon" />
          <span>{time}</span>
        </div>
        
        <div className="event-card-footer">
          <div className="event-price">
            ${price}<span>/ seat</span>
          </div>
          <button className="event-card-btn">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
