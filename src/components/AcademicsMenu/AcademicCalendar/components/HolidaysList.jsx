// components/HolidaysList.jsx
import React, { useState, useMemo } from 'react';
import { MdOutlineHolidayVillage } from 'react-icons/md';

const HolidaysList = ({ mainholidaydata }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Process raw API data into display format
  const holidayData = useMemo(() => {
    if (!mainholidaydata || mainholidaydata.length === 0) return [];

    return mainholidaydata.map(item => {
      // Parse dates
      const start = new Date(item.startDate.replace(' ', 'T'));
      const end = new Date(item.endDate.replace(' ', 'T'));

      // Extract day, month-year, weekday
      const day = start.getDate();
      const monthYear = start.toLocaleString('en-IN', { month: 'short', year: 'numeric' }).toUpperCase();
      const weekday = start.toLocaleString('en-IN', { weekday: 'long' });

      // Determine subtitle: use eventType, or map to a nicer name
      const eventType = item.eventType || 'Holiday';
      const subtitleMap = {
        'Holiday': 'Festival Holiday',
        'Vacation': 'School Vacation',
        'Exam Schedule': 'Examination',
        'Activity': 'School Activity',
        'PTM': 'Parent-Teacher Meeting',
      };
      const subtitle = subtitleMap[eventType] || eventType;

      // Determine tag (e.g., "IN National") based on CalanderName or eventType
      let tag = '';
      const calName = (item.CalanderName || '').toLowerCase();
      if (calName.includes('national') || calName.includes('gazetted')) {
        tag = '🇮🇳 National';
      } else if (calName.includes('religious') || calName.includes('festival')) {
        tag = '🙏 Religious';
      } else if (calName.includes('cultural')) {
        tag = '🎭 Cultural';
      } else if (eventType === 'Vacation') {
        tag = '🏖️ Vacation';
      } else {
        // fallback: use eventType
        tag = eventType;
      }

      // Colour based on event type (matching your legend)
      const colorMap = {
        'Holiday': '#e74c3c',
        'Vacation': '#3498db',
        'Exam Schedule': '#f39c12',
        'Activity': '#00bcd4',
        'PTM': '#9b59b6',
      };
      const color = colorMap[eventType] || '#6c757d';

      return {
        ...item,
        day,
        monthYear,
        weekday,
        title: item.eventTitle || '',
        subtitle,
        tag,
        color,
        eventType,
        // keep raw dates for potential range display (not used in this layout)
      };
    });
  }, [mainholidaydata]);

  // Build unique filter options from event types
  const filterOptions = useMemo(() => {
    const types = holidayData.map(h => h.eventType).filter(Boolean);
    return ['all', ...new Set(types)];
  }, [holidayData]);

  // Filter data based on active filter
  const filteredData = useMemo(() => {
    if (activeFilter === 'all') return holidayData;
    return holidayData.filter(item => item.eventType === activeFilter);
  }, [holidayData, activeFilter]);

  return (
    <div className="container">
      <div className="sec-head holiday-head">
        <div className="sec-icon"><MdOutlineHolidayVillage /></div>
        <div>
          <h2>Holidays & Breaks</h2>
          <p>Gazetted holidays, religious observances &amp; school vacations</p>
        </div>
      </div>

      <div className="holiday-filter">
        <button
          className={`holiday-filter-btn ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All ({holidayData.length})
        </button>
        {filterOptions.map(type => (
          <button
            key={type}
            className={`holiday-filter-btn ${activeFilter === type ? "active" : ""}`}
            onClick={() => setActiveFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>
<div className="holiday-grid">
      
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <div
              key={index}
              className="holiday-card"
              style={{ borderLeftColor: item.color }}
            >
              <div className="holiday-card-day">
                {item.day}
              </div>
              <div className="holiday-card-content">
                <div className="holiday-card-title">{item.title}</div>
                <div className="holiday-card-subtitle">{item.subtitle}</div>
                <div className="holiday-card-meta">
                  <span className="holiday-card-month">{item.monthYear}</span>
                  <span className="holiday-card-weekday">{item.weekday}</span>
                  {item.tag && <span className="holiday-card-tag">{item.tag}</span>}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data-message"><p>No holidays found for this academic year.</p></div>
        )}
      </div>
      
    </div>
  );
};

export default HolidaysList;