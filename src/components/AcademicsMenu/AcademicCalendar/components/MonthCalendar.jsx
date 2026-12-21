// components/MonthCalendar.jsx
import React, { useMemo, useState } from 'react';
import { FaRegCalendarAlt } from 'react-icons/fa';
import { IoKeySharp } from 'react-icons/io5';

const MonthCalendar = ({ 
  maindatacalender, 
  activeMonth, 
  onMonthChange,
  academicYear   // e.g., 2026
}) => {
  const [selectedDay, setSelectedDay] = useState(null);
  // Academic months (April to March)
  const months = useMemo(() => [
    { name: 'April', shortName: 'Apr' },
    { name: 'May', shortName: 'May' },
    { name: 'June', shortName: 'Jun' },
    { name: 'July', shortName: 'Jul' },
    { name: 'August', shortName: 'Aug' },
    { name: 'September', shortName: 'Sep' },
    { name: 'October', shortName: 'Oct' },
    { name: 'November', shortName: 'Nov' },
    { name: 'December', shortName: 'Dec' },
    { name: 'January', shortName: 'Jan' },
    { name: 'February', shortName: 'Feb' },
    { name: 'March', shortName: 'Mar' },
  ], []);

  // Compute current month data (for header and events list)
  const currentMonth = useMemo(() => {
    if (!maindatacalender || maindatacalender.length === 0) {
      return { 
        name: months[activeMonth]?.name || '',
        sdg: months[activeMonth]?.name || '',
        monthEvents: [],
      };
    }

    const monthIndex = (activeMonth + 3) % 12;
    const yearOffset = Math.floor((activeMonth + 3) / 12);
    const year = academicYear + yearOffset;

    // Events that start in this month (for the list below)
    const monthEvents = maindatacalender
      .filter(item => {
        const d = new Date(item.startDate.replace(' ', 'T'));
        return d.getMonth() === monthIndex && d.getFullYear() === year;
      })
      .map(item => {
        const d = new Date(item.startDate.replace(' ', 'T'));
        const day = d.getDate();
        const monthName = d.toLocaleString('en-IN', { month: 'short' });
        return {
          ...item,
          title: item.eventTitle || '',
          dateDisplay: `${day} ${monthName}`,
          sdgTheme: item.eventType || '',
        };
      });

    return {
      name: months[activeMonth]?.name || '',
      sdg: `${months[activeMonth]?.name || ''} ${year}`,
      monthEvents,
    };
  }, [maindatacalender, activeMonth, academicYear, months]);

  // Helper: get all dates between start and end (inclusive)
  const getDateRange = (start, end) => {
    const dates = [];
    let current = new Date(start);
    const endDate = new Date(end);
    current.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    while (current <= endDate) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  // Render the calendar grid as a TABLE (preserves your layout)
  const renderCalendar = () => {
    if (!maindatacalender || maindatacalender.length === 0) {
      return <div className="no-data">No calendar data available</div>;
    }

    const monthIndex = (activeMonth + 3) % 12;
    const yearOffset = Math.floor((activeMonth + 3) / 12);
    const year = academicYear + yearOffset;

    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay(); // 0=Sun

    // Build events per day (including ranges)
    const eventsByDay = {};

    maindatacalender.forEach(item => {
      const start = new Date(item.startDate.replace(' ', 'T'));
      const end = item.endDate ? new Date(item.endDate.replace(' ', 'T')) : null;
      
      let range;
      if (end && end >= start) {
        range = getDateRange(start, end);
      } else {
        range = [start];
      }

      range.forEach(date => {
        if (date.getMonth() === monthIndex && date.getFullYear() === year) {
          const day = date.getDate();
          if (!eventsByDay[day]) eventsByDay[day] = [];
          eventsByDay[day].push(item);
        }
      });
    });

    // Build arrays for the table
    const days = [];
    for (let i = 0; i < startDayOfWeek; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);

    const weeks = [];
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    // Helpers
    const isSunday = (day) => {
      if (!day) return false;
      return new Date(year, monthIndex, day).getDay() === 0;
    };

    const getEventType = (event) => {
      const type = event.eventType?.toLowerCase() || '';
      if (type.includes('holiday')) return 'holiday';
      if (type.includes('vacation')) return 'vacation';
      if (type.includes('exam')) return 'exam';
      if (type.includes('activity') || type.includes('ptm')) return 'event';
      return 'event';
    };

    // Build the table
    return (
      <table className="calendar-table">
        <thead>
          <tr>
            <th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIdx) => (
            <tr key={weekIdx}>
              {week.map((day, dayIdx) => {
                if (day === null) {
                  return <td key={dayIdx} className="cal-day empty"></td>;
                }
                const isSun = isSunday(day);
                const events = eventsByDay[day] || [];
                const firstEvent = events[0];
                const eventType = firstEvent ? getEventType(firstEvent) : '';
                const hasMore = events.length > 1;

                return (
                  <td
                    key={dayIdx}
                    className={`cal-day ${isSun ? 'sunday' : ''} ${eventType}`}
                    onClick={hasMore ? () => setSelectedDay({ day, events }) : undefined}
                    style={hasMore ? { cursor: 'pointer' } : undefined}
                    title={hasMore ? `Click to view all ${events.length} events` : undefined}
                  >
                    <span className="day-number">{day}</span>
                    {events.length > 0 && (
                      <div className="day-events">
                        <span className="event-indicator">
                          {firstEvent.eventTitle}
                          {hasMore && (
                            <span
                              style={{
                                marginLeft: '4px',
                                fontWeight: 700,
                                textDecoration: 'underline',
                                color: '#057C7C',
                              }}
                            >
                              +{events.length - 1}
                            </span>
                          )}
                        </span>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  // Main render – exact same structure as your original
  return (
    <div className="container">
      <div className="cal-nav">
        <div className="sec-head">
          <div className="sec-icon"><FaRegCalendarAlt /></div>
          <div>
            <h2>{currentMonth.name || 'Calendar'}</h2>
            <p>{currentMonth.sdg || 'Monthly Schedule'}</p>
          </div>
        </div>
        <div className="month-sel">
          {months.map((month, index) => (
            <button
              key={month.name}
              className={`ms-btn ${activeMonth === index ? "active" : ""}`}
              onClick={() => onMonthChange(index)}
            >
              {month.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="cal-grid">
        <div className="month-label">
          <span className="mname">{currentMonth.name}</span>
          <span className="sdg-tag">{currentMonth.sdg}</span>
        </div>
        <div className="cal-header">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>
        <div className="cal-body">{renderCalendar()}</div>
      </div>

      <div className="month-events-list">
        <h4>📋 Events in {currentMonth.name}</h4>
        {currentMonth.monthEvents.length > 0 ? (
          <ul className="month-events-grid">
            {currentMonth.monthEvents.map((event, idx) => (
              <li key={idx} className="month-event-item">
                {event.dateDisplay && <span className="me-date-display">{event.dateDisplay} </span>}
                <span className="me-title">{event.title}</span>
                {event.sdgTheme && <span className="me-sdg">{event.sdgTheme}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-events">No events this month</p>
        )}
      </div>

      <div className="fnote">
        <div className="icon"><IoKeySharp /></div>
        <div className="legend-wrap">
          <span className="legend-item"><span className="legend-box holiday-box"></span>Holiday</span>
          <span className="legend-item"><span className="legend-box vacation-box"></span>Vacation</span>
          <span className="legend-item"><span className="legend-box exam-box"></span>Exam</span>
          <span className="legend-item"><span className="legend-box sunday-box"></span>Sunday</span>
          <span className="legend-item"><span className="legend-box event-box"></span>Event</span>
        </div>
      </div>
      {selectedDay && (
        <div
          onClick={() => setSelectedDay(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(10, 25, 47, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: '12px',
              maxWidth: '520px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                background: 'linear-gradient(110deg, #057C7C, #009999)',
                color: '#fff',
                borderBottom: '3px solid #FEDD00',
                borderRadius: '12px 12px 0 0',
              }}
            >
              <h4 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
                {selectedDay.day} {months[activeMonth]?.name} ({selectedDay.events.length} Events)
              </h4>
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                aria-label="Close modal"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid #FEDD00',
                  color: '#fff',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  fontSize: '18px',
                  lineHeight: 1,
                  cursor: 'pointer',
                }}
              >
                &times;
              </button>
            </div>
            <div style={{ padding: '8px 12px' }}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '4px' }}>
                {selectedDay.events.map((ev, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      background: '#f8fafc',
                      borderLeft: '3px solid #009999',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 600, color: '#0b1f3a', fontSize: '13.5px' }}>
                        {ev.eventTitle || ev.title}
                      </span>
                      {ev.eventType && (
                        <span style={{ fontSize: '11px', color: '#057C7C', textTransform: 'capitalize', flexShrink: 0 }}>
                          {ev.eventType}
                        </span>
                      )}
                    </div>
                    {ev.description && (
                      <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                        {ev.description}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MonthCalendar;