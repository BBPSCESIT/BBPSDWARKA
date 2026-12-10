// components/EventsList.jsx
import React, { useState, useMemo } from 'react';
import { MdOutlineEmojiEvents } from 'react-icons/md';
import { FaRegCalendarAlt } from 'react-icons/fa';

const EventsList = ({ maineventdata }) => {
  const [filter, setFilter] = useState('all');

  // Get unique event types for filter buttons
  const filterOptions = useMemo(() => {
    const types = maineventdata.map(item => item.eventType).filter(Boolean);
    return ['all', ...new Set(types)];
  }, [maineventdata]);

  const filteredData = useMemo(() => {
    if (filter === 'all') return maineventdata;
    return maineventdata.filter(item => item.eventType === filter);
  }, [maineventdata, filter]);

  // Helper to format date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr.replace(' ', 'T'));
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="container">
      <div className="sec-head holiday-head">
        <div className="sec-icon"><MdOutlineEmojiEvents /></div>
        <div>
          <h2>Events & PTMs</h2>
          <p>School events, activities, and parent-teacher meetings</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="holiday-filter">
        {filterOptions.map(type => (
          <button
            key={type}
            className={`holiday-filter-btn ${filter === type ? 'active' : ''}`}
            onClick={() => setFilter(type)}
          >
            {type === 'all' ? `All (${maineventdata.length})` : type}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      <div className="event-grid">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <div key={index} className="event-card">
              <div className="event-header">
                <span className="event-tag">{item.eventType || 'Activity'}</span>
              </div>
              <h3>{item.eventTitle}</h3>
              <div className="event-date">
                <FaRegCalendarAlt /> {formatDate(item.startDate)}
                {item.endDate && item.endDate !== item.startDate && (
                  <span> – {formatDate(item.endDate)}</span>
                )}
              </div>
              {item.CalanderName && (
                <div className="event-meta">
                  <span>📋 {item.CalanderName}</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-events-message">
            <div className="no-events-icon">🎯</div>
            <p>No events found for the selected period.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsList;