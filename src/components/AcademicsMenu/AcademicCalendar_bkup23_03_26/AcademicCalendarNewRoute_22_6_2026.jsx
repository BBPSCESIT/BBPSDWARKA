import React, { useState, useEffect } from 'react';
import './AcademicCalendar.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import academicCalendar from '../../../assets/images/academicCalendar_banner.jpg';
import { FaRegCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoKeySharp } from "react-icons/io5";
import constants from '../../../services/constants.js';
import axios from 'axios';

const tabs = [
  {
    id: "terms",
    label: (
      <>
        <FaAlignLeft />
        <span>Terms Overview</span>
      </>
    )
  },
  { id: "calendar", label: (
      <>
        <FaRegCalendarAlt />
        <span>Month Calendar</span>
      </>
    ) },
  { id: "holidays", label: (
      <>
        <MdOutlineHolidayVillage />
        <span>Holidays</span>
      </>
    ) },
  { id: "exams", label: (
      <>
        <FaRegNewspaper />
        <span>Examinations</span>
      </>
    ) },
  { id: "events", label: (
      <>
        <MdOutlineEmojiEvents />
        <span>Events & PTMs</span>
      </>
    ) },
];

const AcademicCalendarNewRoute = () => {
  const [activeTab, setActiveTab] = useState("terms");
  const [activeMonth, setActiveMonth] = useState(0);
  const [calendarData, setCalendarData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeHolidayFilter, setActiveHolidayFilter] = useState("all");
  const [activeEventFilter, setActiveEventFilter] = useState("all");

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://newuat.olive.co.in/balbhartidwarka/academic-calendar-event');
        setCalendarData(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching calendar data:', err);
        setError('Failed to load calendar data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Process API data into structured format
  const processAPIData = (data) => {
    if (!data || !data[0] || !data[0].view) return null;

    const views = data[0].view;
    let holidays = [];
    let terms = [];
    let events = [];

    views.forEach(view => {
      if (view.field_event === 'Holidays' && view.view) {
        // Process holidays
        view.view.forEach(item => {
          const dateStr = item.field_event_date || '';
          const dateMatch = dateStr.match(/datetime="([^"]+)"/);
          const date = dateMatch ? new Date(dateMatch[1]) : null;
          
          holidays.push({
            id: item.id,
            title: item.field_title_calendar || '',
            description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
            date: date,
            dateDisplay: date ? date.toLocaleDateString('en-US', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            }) : '',
            month: item.field_month || '',
            holidayCategory: item.field_holiday_category || '',
            academicSession: item.field_academic_session || '',
            eventColor: item.field_event_color || '',
            sdgTheme: item.field_sdg_theme || '',
          });
        });
      } else if (view.field_event === 'Terms Overview' && view.view) {
        // Process terms
        view.view.forEach(item => {
          terms.push({
            id: item.id,
            title: item.field_title_calendar || '',
            description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
            date: item.field_event_date || '',
            month: item.field_month || '',
            term: item.field_terms || '',
            academicSession: item.field_academic_session || '',
            eventColor: item.field_event_color || '',
          });
        });
      } else if (view.field_event === 'Events & PTMs' && view.view) {
        // Process events
        view.view.forEach(item => {
          const dateStr = item.field_event_date || '';
          const dateMatch = dateStr.match(/datetime="([^"]+)"/);
          const date = dateMatch ? new Date(dateMatch[1]) : null;
          
          events.push({
            id: item.id,
            title: item.field_title_calendar || '',
            description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
            date: date,
            dateDisplay: date ? date.toLocaleDateString('en-US', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            }) : '',
            month: item.field_month || '',
            ptmCategory: item.field_ptm_category || '',
            academicSession: item.field_academic_session || '',
            eventColor: item.field_event_color || '',
            sdgTheme: item.field_sdg_theme || '',
          });
        });
      }
    });

    return { holidays, terms, events };
  };

  // Generate month data for calendar view
  const generateMonthData = (holidays, events) => {
    const months = [];
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                        'July', 'August', 'September', 'October', 'November', 'December'];
    
    // Group events and holidays by month
    const groupedByMonth = {};
    
    holidays.forEach(holiday => {
      if (holiday.date) {
        const monthKey = holiday.date.getMonth();
        const day = holiday.date.getDate();
        
        if (!groupedByMonth[monthKey]) {
          groupedByMonth[monthKey] = {
            events: {},
            holidays: [],
            vacation: [],
            exams: [],
            spans: []
          };
        }
        
        if (!groupedByMonth[monthKey].events[day]) {
          groupedByMonth[monthKey].events[day] = [];
        }
        
        groupedByMonth[monthKey].events[day].push({
          t: holiday.title,
          c: 'red' // Holiday color
        });
        
        groupedByMonth[monthKey].holidays.push(day);
      }
    });
    
    events.forEach(event => {
      if (event.date) {
        const monthKey = event.date.getMonth();
        const day = event.date.getDate();
        
        if (!groupedByMonth[monthKey]) {
          groupedByMonth[monthKey] = {
            events: {},
            holidays: [],
            vacation: [],
            exams: [],
            spans: []
          };
        }
        
        if (!groupedByMonth[monthKey].events[day]) {
          groupedByMonth[monthKey].events[day] = [];
        }
        
        groupedByMonth[monthKey].events[day].push({
          t: event.title,
          c: event.eventColor || 'blue'
        });
      }
    });
    
    // Create month objects
    for (let i = 0; i < 12; i++) {
      const monthData = groupedByMonth[i] || {
        events: {},
        holidays: [],
        vacation: [],
        exams: [],
        spans: []
      };
      
      const firstDay = new Date(2026, i, 1).getDay();
      const daysInMonth = new Date(2026, i + 1, 0).getDate();
      
      months.push({
        name: `${monthNames[i]} 2026`,
        sdg: `SDG Theme ${i + 1}`,
        startDay: firstDay,
        days: daysInMonth,
        events: monthData.events,
        holidays: monthData.holidays,
        vacation: [],
        exams: [],
        spans: []
      });
    }
    
    return months;
  };

  const processedData = calendarData ? processAPIData(calendarData) : null;
  const MONTHS = processedData ? generateMonthData(processedData.holidays, processedData.events) : [];

  const currentMonth = MONTHS && MONTHS.length > 0 ? MONTHS[activeMonth] : null;

  // Render calendar
  const renderCalendar = () => {
    if (!currentMonth) return null;
    
    const cells = [];

    for (let i = 0; i < currentMonth.startDay; i++) {
      cells.push(
        <div key={`empty-${i}`} className="cal-cell empty"></div>
      );
    }

    for (let d = 1; d <= currentMonth.days; d++) {
      const dayOfWeek = (currentMonth.startDay + d - 1) % 7;
      let cls = 'cal-cell';

      if (dayOfWeek === 0) cls += ' sunday';
      if (currentMonth.holidays.includes(d)) cls += ' holiday';
      if (currentMonth.vacation.includes(d)) cls += ' vacation';
      if (currentMonth.exams.includes(d)) cls += ' exam';

      cells.push(
        <div key={d} className={cls}>
          <div className="day-num">{d}</div>
          
          {currentMonth.spans?.map((sp, idx) => {
            if (d === sp.from) {
              return (
                <div key={idx} className="span-bar" style={{ background: sp.c }}>
                  {sp.label}
                </div>
              );
            }
            return null;
          })}

          {currentMonth.events?.[d]?.map((ev, idx) => (
            <div key={idx} className={`ev-item ${ev.c}`}>
              {ev.t}
            </div>
          ))}
        </div>
      );
    }

    return cells;
  };

  if (loading) {
    return (
      <div className="academicCalendarPage">
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading Academic Calendar...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="academicCalendarPage">
        <div className="error-container">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  // Get holiday data for display
  const holidayData = processedData?.holidays.map(holiday => ({
    date: holiday.date?.getDate() || '',
    month: holiday.date ? holiday.date.toLocaleString('en-US', { month: 'short' }).toUpperCase() + ` '${holiday.date.getFullYear().toString().slice(-2)}` : '',
    title: holiday.title,
    type: holiday.holidayCategory?.toLowerCase() || 'general',
    color: 'blue',
    icon: holiday.holidayCategory || '📅'
  })) || [];

  // Get event data for display
  const eventData = processedData?.events.map(event => ({
    type: event.ptmCategory?.toLowerCase() || 'general',
    color: event.eventColor || 'blue',
    tag: event.ptmCategory || 'Event',
    title: event.title,
    date: event.dateDisplay || '',
    cls: 'All Classes',
    desc: event.description || ''
  })) || [];

  return (
    <>
      <div className="academicCalendarPage">
        <div className="academic-calendar">
          {/* HERO */}
          <div className="hero">
            <div className="school-badge">
              <span className="badge-dot"></span>
              Academic Year 2026–27 | Bal Bharati Public School, Dwarka
            </div>
            <h2>Academic <span>Calendar</span></h2>
            <p>Complete month-wise schedule of events, holidays, PTMs, examinations, and special activities.</p>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-num">12</div>
                <div className="stat-lbl">Months</div>
              </div>
              <div className="stat">
                <div className="stat-num">{holidayData.length}</div>
                <div className="stat-lbl">Holidays</div>
              </div>
              <div className="stat">
                <div className="stat-num">8+</div>
                <div className="stat-lbl">Exams</div>
              </div>
              <div className="stat">
                <div className="stat-num">{eventData.length}</div>
                <div className="stat-lbl">Events</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs-wrap">
            <div className="container">
              <div className="tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`tab ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="section-calendar">
            {/* TERMS OVERVIEW TAB */}
            {activeTab === "terms" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <FaAlignLeft />
                  </div>
                  <div>
                    <h2>Terms Overview</h2>
                    <p>Academic year divided into two structured terms</p>
                  </div>
                </div>

                <div className="term-grid">
                  {/* Term 1 */}
                  <div className="term-card blue">
                    <div className="term-top-shape"></div>
                    <div className="term-header">
                      <span className="term-small">FIRST TERM</span>
                      <h3>Term I</h3>
                      <p>📅 April 2026 – September 2026</p>
                    </div>
                    <div className="term-body">
                      {processedData?.terms
                        .filter(term => term.term === 'Term1')
                        .map((term, index) => (
                          <div key={index} className="term-row">
                            <span>{term.title}</span>
                            <strong>{term.month || ''}</strong>
                          </div>
                        ))}
                      <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">~120 Days</strong>
                      </div>
                    </div>
                  </div>

                  {/* Term 2 */}
                  <div className="term-card green">
                    <div className="term-top-shape"></div>
                    <div className="term-header">
                      <span className="term-small">SECOND TERM</span>
                      <h3>Term II</h3>
                      <p>📅 October 2026 – March 2027</p>
                    </div>
                    <div className="term-body">
                      {processedData?.terms
                        .filter(term => term.term === 'Term2')
                        .map((term, index) => (
                          <div key={index} className="term-row">
                            <span>{term.title}</span>
                            <strong>{term.month || ''}</strong>
                          </div>
                        ))}
                      <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">~125 Days</strong>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="term-card orange">
                    <div className="term-arrow">❯</div>
                    <div className="term-header">
                      <span className="term-small">FULL YEAR SUMMARY</span>
                      <h3>2026–27</h3>
                      <p>📅 April 2026 – March 2027</p>
                    </div>
                    <div className="term-body">
                      <div className="term-row">
                        <span>📅 Total Working Days</span>
                        <strong className="term-pill green">245 Days</strong>
                      </div>
                      <div className="term-row">
                        <span>🎉 Total Holidays</span>
                        <strong>{holidayData.length}+ Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Examinations</span>
                        <strong>6 Assessments</strong>
                      </div>
                      <div className="term-row">
                        <span>🏆 Sports Events</span>
                        <strong>5+ Events</strong>
                      </div>
                      <div className="term-row">
                        <span>🎭 Cultural Events</span>
                        <strong>{eventData.length}+ Events</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CALENDAR TAB */}
            {activeTab === "calendar" && (
              <div className="container">
                <div className="cal-nav">
                  <div className="sec-head">
                    <div className="sec-icon">
                      <FaRegCalendarAlt />
                    </div>
                    <div>
                      <h2>{currentMonth?.name || 'Calendar'}</h2>
                      <p>{currentMonth?.sdg || 'Monthly Schedule'}</p>
                    </div>
                  </div>
                  <div className="month-sel">
                    {MONTHS.map((month, index) => (
                      <button
                        key={month.name}
                        className={`ms-btn ${activeMonth === index ? "active" : ""}`}
                        onClick={() => setActiveMonth(index)}
                      >
                        {month.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cal-grid">
                  <div className="month-label">
                    <span className="mname">{currentMonth?.name || ''}</span>
                    <span className="sdg-tag">{currentMonth?.sdg || ''}</span>
                  </div>
                  <div className="cal-header">
                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                  </div>
                  <div className="cal-body">
                    {renderCalendar()}
                  </div>
                </div>

                {/* Legend */}
                <div className="fnote">
                  <div className="icon"><IoKeySharp /></div>
                  <div className="legend-wrap">
                    <span className="legend-item">
                      <span className="legend-box holiday-box"></span>
                      Holiday
                    </span>
                    <span className="legend-item">
                      <span className="legend-box vacation-box"></span>
                      Vacation
                    </span>
                    <span className="legend-item">
                      <span className="legend-box exam-box"></span>
                      Exam
                    </span>
                    <span className="legend-item">
                      <span className="legend-box sunday-box"></span>
                      Sunday
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* HOLIDAYS TAB */}
            {activeTab === "holidays" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <MdOutlineHolidayVillage />
                  </div>
                  <div>
                    <h2>Holidays & Breaks</h2>
                    <p>Gazetted holidays, religious observances & school vacations</p>
                  </div>
                </div>

                {/* Filters */}
                <div className="holiday-filter">
                  <button
                    className={`holiday-filter-btn ${activeHolidayFilter === "all" ? "active" : ""}`}
                    onClick={() => setActiveHolidayFilter("all")}
                  >
                    All
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeHolidayFilter === "national" ? "active" : ""}`}
                    onClick={() => setActiveHolidayFilter("national")}
                  >
                    🇮🇳 National
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeHolidayFilter === "religious" ? "active" : ""}`}
                    onClick={() => setActiveHolidayFilter("religious")}
                  >
                    🙏 Religious
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeHolidayFilter === "break" ? "active" : ""}`}
                    onClick={() => setActiveHolidayFilter("break")}
                  >
                    🏖️ School Breaks
                  </button>
                </div>

                {/* Holiday Grid */}
                <div className="holiday-grid">
                  {holidayData
                    .filter(item => {
                      if (activeHolidayFilter === "all") return true;
                      return item.type === activeHolidayFilter;
                    })
                    .map((item, index) => (
                      <div key={index} className={`holiday-card ${item.color}`}>
                        <div className="holiday-date">
                          <h3>{item.date}</h3>
                          <span>{item.month}</span>
                        </div>
                        <div className="holiday-content">
                          <h4>{item.title}</h4>
                          <p>{item.icon}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* EXAMINATIONS TAB */}
            {activeTab === "exams" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <FaRegNewspaper />
                  </div>
                  <div>
                    <h2>Examination Schedule</h2>
                    <p>Assessment calendar for 2026–27</p>
                  </div>
                </div>

                <div className="exam-timeline">
                  <div className="exam-term-title">
                    TERM I – APRIL TO SEPTEMBER 2026
                  </div>
                  <div className="exam-timeline-inner">
                    {processedData?.terms
                      .filter(term => term.term === 'Term1' && term.title.includes('Periodic'))
                      .map((term, index) => (
                        <div key={index} className="exam-item blue">
                          <div className="exam-dot"></div>
                          <div className="exam-card">
                            <h3>{term.title}</h3>
                            <div className="exam-meta">
                              <span><FaRegCalendarAlt /> {term.month || ''}</span>
                              <span>🏫 All Classes</span>
                              <span>📚 All Subjects</span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>

                  <div className="exam-term-title">
                    TERM II – OCTOBER 2026 TO MARCH 2027
                  </div>
                  <div className="exam-timeline-inner">
                    {processedData?.terms
                      .filter(term => term.term === 'Term2')
                      .map((term, index) => (
                        <div key={index} className="exam-item purple">
                          <div className="exam-dot"></div>
                          <div className="exam-card">
                            <h3>{term.title}</h3>
                            <div className="exam-meta">
                              <span><FaRegCalendarAlt /> {term.month || ''}</span>
                              <span>🏫 All Classes</span>
                              <span>📚 All Subjects</span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* EVENTS & PTMS TAB */}
            {activeTab === "events" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <MdOutlineEmojiEvents />
                  </div>
                  <div>
                    <h2>Events & PTMs</h2>
                    <p>Special weeks, inter-school events, PTMs and celebrations</p>
                  </div>
                </div>

                {/* Filters */}
                <div className="holiday-filter">
                  <button
                    className={`holiday-filter-btn ${activeEventFilter === "all" ? "active" : ""}`}
                    onClick={() => setActiveEventFilter("all")}
                  >
                    All
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeEventFilter === "ptm" ? "active" : ""}`}
                    onClick={() => setActiveEventFilter("ptm")}
                  >
                    🧑‍🏫 PTMs
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeEventFilter === "inter" ? "active" : ""}`}
                    onClick={() => setActiveEventFilter("inter")}
                  >
                    🏆 Inter-School
                  </button>
                  <button
                    className={`holiday-filter-btn ${activeEventFilter === "week" ? "active" : ""}`}
                    onClick={() => setActiveEventFilter("week")}
                  >
                    🚶 Special Weeks
                  </button>
                </div>

                {/* Event Grid */}
                <div className="event-grid">
                  {eventData
                    .filter(item => {
                      if (activeEventFilter === "all") return true;
                      return item.type === activeEventFilter;
                    })
                    .map((item, index) => (
                      <div key={index} className={`event-card ${item.color}`}>
                        <div className="event-tag">{item.tag}</div>
                        <h3>{item.title}</h3>
                        <div className="event-date">
                          <FaRegCalendarAlt /> {item.date}
                        </div>
                        <div className="event-meta">🏫 {item.cls}</div>
                        <div className="event-desc">👨‍🏫 {item.desc}</div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AcademicCalendarNewRoute;