// components/ExaminationsList.jsx
import React, { useState, useMemo } from "react";
import { FaRegNewspaper, FaRegCalendarAlt } from "react-icons/fa";

const ExaminationsList = ({ mainexamdata }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Process raw API data
  const examData = useMemo(() => {
    if (!mainexamdata || mainexamdata.length === 0) return [];

    return mainexamdata.map(item => {
      const start = new Date(item.startDate.replace(' ', 'T'));
      const end = new Date(item.endDate.replace(' ', 'T'));

      // Format date: single or range
      const isSameDay = start.toDateString() === end.toDateString();
      const dateDisplay = isSameDay
        ? start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
        : `${start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`;

      // Use the actual eventType for filtering
      const type = item.eventType || 'Other';

      // Colour mapping (matches your legend)
      const colorMap = {
        'Exam Schedule': '#f39c12',
        'PTM': '#9b59b6',
        'Activity': '#00bcd4',
        'Holiday': '#e74c3c',
        'Vacation': '#3498db',
        'Other': '#6c757d',
      };
      const color = colorMap[type] || '#6c757d';

      return {
        ...item,
        title: item.eventTitle || '',
        date: dateDisplay,
        month: start.toLocaleString('en-IN', { month: 'short', year: 'numeric' }),
        type,
        color,
        description: '', // not available in API
        termsSession: '', // not available
      };
    });
  }, [mainexamdata]);

  // Build unique filter options from event types
  const filterOptions = useMemo(() => {
    const types = examData.map(e => e.type).filter(Boolean);
    return ['all', ...new Set(types)];
  }, [examData]);

  // Filter data based on active filter
  const filteredData = useMemo(() => {
    if (activeFilter === 'all') return examData;
    return examData.filter(item => item.type === activeFilter);
  }, [examData, activeFilter]);

  return (
    <div className="container">
      <div className="sec-head holiday-head">
        <div className="sec-icon"><FaRegNewspaper /></div>
        <div>
          <h2>Examination Schedule</h2>
          <p>Assessment calendar for 2026–27</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="holiday-filter">
        <button
          className={`holiday-filter-btn ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All ({examData.length})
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

      {/* Timeline */}
      <div className="exam-timeline">
        {filteredData.length > 0 ? (
          filteredData.map((exam, index) => (
            <div
              key={index}
              className="exam-item"
              style={{ borderLeftColor: exam.color }}
            >
              <div
                className="exam-dot"
                style={{ background: exam.color }}
              />
              <div
                className="exam-card"
                style={{ borderColor: exam.color }}
              >
                <h3>{exam.title}</h3>
                <div className="exam-meta">
                  <span>
                    <FaRegCalendarAlt /> {exam.date}
                  </span>
                  {/* <span>📚 All Subjects</span> */}
                </div>
                {exam.description && (
                  <div className="exam-desc">{exam.description}</div>
                )}
                {exam.termsSession && (
                  <div className="exam-session">{exam.termsSession}</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-data-message">
            <p>No examinations scheduled at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExaminationsList;