import React, { useState } from 'react';
import { Ticket } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import EventDetail from './pages/EventDetail';
import BookingSuccess from './pages/BookingSuccess';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard'); // 'dashboard', 'detail', 'success'
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Navigation handlers
  const handleSelectEvent = (eventId) => {
    setSelectedEventId(eventId);
    setCurrentPage('detail');
  };

  const handleBookingSuccess = (booking) => {
    setConfirmedBooking(booking);
    setCurrentPage('success');
  };

  const handleBackToDashboard = () => {
    setSelectedEventId(null);
    setConfirmedBooking(null);
    setCurrentPage('dashboard');
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <header className="navbar">
        <div className="nav-brand" onClick={handleBackToDashboard}>
          <Ticket className="nav-logo-icon" size={28} />
          <span>ShowPass</span>
        </div>
        <nav className="nav-links">
          <button 
            className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={handleBackToDashboard}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
          >
            Events
          </button>
        </nav>
      </header>

      {/* Main App Content Area */}
      <main className="main-content">
        {currentPage === 'dashboard' && (
          <Dashboard onSelectEvent={handleSelectEvent} />
        )}
        
        {currentPage === 'detail' && (
          <EventDetail 
            eventId={selectedEventId} 
            onBack={handleBackToDashboard} 
            onBookingSuccess={handleBookingSuccess} 
          />
        )}
        
        {currentPage === 'success' && (
          <BookingSuccess 
            booking={confirmedBooking} 
            onBackToHome={handleBackToDashboard} 
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '2rem 1.5rem', 
        color: 'var(--text-muted)', 
        fontSize: '0.85rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        marginTop: '3rem'
      }}>
        <p>&copy; 2026 ShowPass Ticket Booking System. Designed for Internship Project Submission.</p>
      </footer>
    </div>
  );
}

export default App;
