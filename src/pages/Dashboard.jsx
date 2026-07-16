import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { mockEvents } from '../data/mockEvents';
import EventCard from '../components/EventCard';

const Dashboard = ({ onSelectEvent }) => {
  const [events, setEvents] = useState(mockEvents);
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  
  // Search and Category states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Handle filtering logic
  useEffect(() => {
    let result = events;

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(event => event.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      result = result.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredEvents(result);
  }, [searchQuery, activeCategory, events]);

  return (
    <div>
      {/* Hero section */}
      <div className="hero-banner glass-panel">
        <div className="hero-content">
          <span className="hero-tagline">Experience the Best Live Events</span>
          <h1 className="hero-title">Book Tickets Instantly</h1>
          <p className="hero-desc">
            Discover and book tickets for movies, concert tours, comedy specials, and live symphony orchestras. Enjoy visual interactive seat choices in real-time.
          </p>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="filter-section">
        <div className="filter-categories">
          {['All', 'Movie', 'Concert', 'Comedy'].map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === 'All' ? 'All Events' : category + 's'}
            </button>
          ))}
        </div>

        <div className="search-container">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="search-input"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Event Cards Grid */}
      {filteredEvents.length > 0 ? (
        <div className="event-grid">
          {filteredEvents.map(event => (
            <EventCard 
              key={event._id} 
              event={event} 
              onClick={() => onSelectEvent(event._id)} 
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: 500 }}>No events found matching your criteria.</p>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Try clearing your filters or checking your spelling.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
