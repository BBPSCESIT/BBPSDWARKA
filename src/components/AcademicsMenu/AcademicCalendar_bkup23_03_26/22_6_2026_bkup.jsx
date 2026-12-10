import React, { useState, useEffect, useMemo } from 'react';
import './AcademicCalendar.css';
import { FaRegCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoKeySharp } from "react-icons/io5";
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

const MONTHS_LIST = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];

const AcademicCalendarNewRoute = () => {
  const [activeTab, setActiveTab] = useState("terms");
  const [activeMonth, setActiveMonth] = useState(3);
  const [calendarData, setCalendarData] = useState({
    holidays: [],
    terms: [],
    events: [],
    viewData: [],
    rawData: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeHolidayFilter, setActiveHolidayFilter] = useState("all");
  const [activeEventFilter, setActiveEventFilter] = useState("all");
  const [selectedYear, setSelectedYear] = useState(2026);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://newuat.olive.co.in/balbhartidwarka/academic-calendar-event');
        console.log('Full API Response:', response.data);
        
        if (response.data && response.data[0] && response.data[0].view) {
          const views = response.data[0].view;
          let holidays = [];
          let terms = [];
          let events = [];
          let viewData = [];

          // Process each view
          views.forEach(view => {
            viewData.push({
              id: view.id,
              title: view.field_event,
              description: view.field_event_description?.replace(/<[^>]*>/g, '') || '',
              type: view.field_title_event_type || '',
              icon: view.field_upload_icon_event_type || '',
              items: []
            });

            if (view.view && Array.isArray(view.view)) {
              view.view.forEach(item => {
                // Process based on the parent view type
                if (view.field_event === 'Holidays' || view.field_event === 'Holidays & Breaks') {
                  const holiday = processHolidayItem(item);
                  holidays.push(holiday);
                  // Add to view items
                  viewData[viewData.length - 1].items.push(holiday);
                } else if (view.field_event === 'Terms Overview') {
                  const term = processTermItem(item);
                  terms.push(term);
                  viewData[viewData.length - 1].items.push(term);
                } else if (view.field_event === 'Events & PTMs' || view.field_event === 'Events &amp; PTMs') {
                  const event = processEventItem(item);
                  events.push(event);
                  viewData[viewData.length - 1].items.push(event);
                }
              });
            }
          });

          console.log('Processed View Data:', viewData);
          console.log('Processed Holidays:', holidays);
          console.log('Processed Terms:', terms);
          console.log('Processed Events:', events);

          setCalendarData({ 
            holidays, 
            terms, 
            events,
            viewData,
            rawData: response.data[0]
          });
        }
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

  // Helper functions to process different item types
  const processHolidayItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    
    return {
      id: item.id,
      title: item.field_title_calendar || '',
      description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
      date: date,
      dateDisplay: date ? date.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }) : '',
      dateShort: date ? date.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'short' 
      }) : '',
      month: item.field_month || '',
      holidayCategory: item.field_holiday_category || 'General',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#FF6B6B',
      sdgTheme: item.field_sdg_theme || '',
      dayOfWeek: date ? date.toLocaleDateString('en-US', { weekday: 'long' }) : '',
      terms: item.field_terms || '',
      termsDate: item.field_terms_date || '',
      termsSession: item.field_terms_session || '',
      ptmCategory: item.field_ptm_category || '',
    };
  };

  const processTermItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    
    return {
      id: item.id,
      title: item.field_title_calendar || '',
      description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
      date: date,
      dateDisplay: date ? date.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }) : '',
      month: item.field_month || '',
      term: item.field_terms || '',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#4A90D9',
      sdgTheme: item.field_sdg_theme || '',
      termsDate: item.field_terms_date || '',
      termsSession: item.field_terms_session || '',
      holidayCategory: item.field_holiday_category || '',
      ptmCategory: item.field_ptm_category || '',
      workingDays: Number(item.field_working_days || 0),
    };
  };
   const term1Data = calendarData.terms.filter(term => term.term === 'Term1');
  const term2Data = calendarData.terms.filter(term => term.term === 'Term2');

const term1WorkingDays =
  term1Data.find(item => item.workingDays)?.workingDays || 0;

const term2WorkingDays =
  term2Data.find(item => item.workingDays)?.workingDays || 0;

const totalWorkingDays =
  term1WorkingDays + term2WorkingDays;
  const term1Assessments = term1Data.filter(
  item =>
    item.title?.toLowerCase().includes("test") ||
    item.title?.toLowerCase().includes("exam") ||
    item.title?.toLowerCase().includes("assessment") ||
    item.title?.toLowerCase().includes("periodic")
).length;

const term2Assessments = term2Data.filter(
  item =>
    item.title?.toLowerCase().includes("test") ||
    item.title?.toLowerCase().includes("exam") ||
    item.title?.toLowerCase().includes("assessment") ||
    item.title?.toLowerCase().includes("periodic")
).length;

const totalAssessments =
  term1Assessments + term2Assessments;
  const processEventItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    
    let classInfo = 'All Classes';
    const description = item.field_description_calendar?.replace(/<[^>]*>/g, '') || '';
    const classMatch = description.match(/Classes?\s+([IVXLCDM]+(?:\s*[–\-]\s*[IVXLCDM]+)?)/i);
    if (classMatch) {
      classInfo = classMatch[1];
    }
    
    let eventType = 'general';
    let eventIcon = '📋';
    if (item.field_ptm_category) {
      eventType = item.field_ptm_category.toLowerCase();
      if (eventType.includes('ptm')) eventIcon = '🧑‍🏫';
      else if (eventType.includes('inter')) eventIcon = '🏆';
      else if (eventType.includes('week')) eventIcon = '📅';
    } else if (description.toLowerCase().includes('ptm')) {
      eventType = 'ptm';
      eventIcon = '🧑‍🏫';
    } else if (description.toLowerCase().includes('inter-school') || description.toLowerCase().includes('interschool')) {
      eventType = 'inter';
      eventIcon = '🏆';
    } else if (description.toLowerCase().includes('week')) {
      eventType = 'week';
      eventIcon = '📅';
    } else if (description.toLowerCase().includes('fest') || description.toLowerCase().includes('celebration')) {
      eventType = 'celebration';
      eventIcon = '🎉';
    }
    
    return {
      id: item.id,
      title: item.field_title_calendar || '',
      description: description,
      date: date,
      dateDisplay: date ? date.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }) : '',
      dateShort: date ? date.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'short' 
      }) : '',
      month: item.field_month || '',
      ptmCategory: item.field_ptm_category || 'General',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#4A90D9',
      sdgTheme: item.field_sdg_theme || '',
      classInfo: classInfo,
      eventType: eventType,
      eventIcon: eventIcon,
      dayOfWeek: date ? date.toLocaleDateString('en-US', { weekday: 'long' }) : '',
      terms: item.field_terms || '',
      termsDate: item.field_terms_date || '',
      termsSession: item.field_terms_session || '',
      holidayCategory: item.field_holiday_category || '',
    };
  };

  // Generate calendar months dynamically
  const generateMonths = (holidays, events, year) => {
    const months = [];
    
    for (let i = 0; i < 12; i++) {
      const firstDay = new Date(year, i, 1).getDay();
      const daysInMonth = new Date(year, i + 1, 0).getDate();
      
      months.push({
        name: `${MONTHS_LIST[i]} ${year}`,
        shortName: MONTHS_LIST[i].substring(0, 3),
        sdg: `Monthly Schedule`,
        startDay: firstDay,
        days: daysInMonth,
        events: {},
        holidays: [],
        vacation: [],
        exams: [],
        spans: [],
        monthEvents: []
      });
    }

    holidays.forEach(holiday => {
      if (holiday.date) {
        const monthKey = holiday.date.getMonth();
        const day = holiday.date.getDate();
        
        if (months[monthKey]) {
          if (!months[monthKey].events[day]) {
            months[monthKey].events[day] = [];
          }
          months[monthKey].events[day].push({
            t: holiday.title,
            c: holiday.eventColor || '#FF6B6B',
            type: 'holiday',
            sdg: holiday.sdgTheme,
            category: holiday.holidayCategory
          });
          months[monthKey].holidays.push(day);
          months[monthKey].monthEvents.push({ 
            day, 
            ...holiday, 
            eventType: 'holiday',
            dateDisplay: holiday.dateDisplay
          });
        }
      }
    });

    events.forEach(event => {
      if (event.date) {
        const monthKey = event.date.getMonth();
        const day = event.date.getDate();
        
        if (months[monthKey]) {
          if (!months[monthKey].events[day]) {
            months[monthKey].events[day] = [];
          }
          months[monthKey].events[day].push({
            t: event.title,
            c: event.eventColor || '#4A90D9',
            type: 'event',
            sdg: event.sdgTheme,
            category: event.ptmCategory,
            icon: event.eventIcon
          });
          months[monthKey].monthEvents.push({ 
            day, 
            ...event, 
            eventType: 'event',
            dateDisplay: event.dateDisplay
          });
        }
      }
    });

    return months;
  };

  // Find specific view data by title
  const getViewData = (title) => {
    return calendarData.viewData.find(v => 
      console.log('Comparing view title:', v.title, 'with', title) ||
      v.title === title || 
      v.title === 'Holidays' || 
      v.title === 'Terms Overview' || 
      v.title === 'Events & PTMs' || 
      v.title === 'Events &amp; PTMs'
    );
  };

  const MONTHS = generateMonths(calendarData.holidays, calendarData.events, selectedYear);
  const currentMonth = MONTHS[activeMonth] || MONTHS[0];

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

      const dayEvents = currentMonth.events?.[d] || [];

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

          {dayEvents.map((ev, idx) => (
            <div key={idx} className={`ev-item ${ev.type}`} style={{ 
              borderLeft: `3px solid ${ev.c}`,
              background: `${ev.c}15`
            }}>
              <span className="ev-icon">{ev.icon || '📌'}</span>
              <span className="ev-text">{ev.t}</span>
              {ev.sdg && <span className="ev-sdg">{ev.sdg}</span>}
            </div>
          ))}
        </div>
      );
    }

    return cells;
  };

  // Get view-specific data
  const holidaysView = getViewData('Holidays');
  const termsView = getViewData('Terms Overview');
  const eventsView = getViewData('Events & PTMs');

  // Prepare display data
  const holidayData = calendarData.holidays.map(holiday => ({
    date: holiday.date?.getDate() || '',
    month: holiday.date ? holiday.date.toLocaleString('en-US', { month: 'short' }).toUpperCase() + ` '${holiday.date.getFullYear().toString().slice(-2)}` : '',
    fullDate: holiday.dateDisplay || '',
    title: holiday.title,
    description: holiday.description,
    type: holiday.holidayCategory?.toLowerCase() || 'general',
    color: holiday.eventColor || '#FF6B6B',
    icon: holiday.holidayCategory === 'National' ? '🇮🇳 National' :  holiday.holidayCategory === 'Religious' ? '🙏' : '📅',
    sdg: holiday.sdgTheme,
    dayOfWeek: holiday.dayOfWeek,
    termsDate: holiday.termsDate,
    termsSession: holiday.termsSession,
  }));

  const eventData = calendarData.events.map(event => ({
    type: event.eventType || 'general',
    color: event.eventColor || '#4A90D9',
    tag: event.ptmCategory || 'Event',
    title: event.title,
    date: event.dateDisplay || '',
    shortDate: event.dateShort || '',
    cls: event.classInfo || 'All Classes',
    desc: event.description || '',
    sdg: event.sdgTheme,
    dayOfWeek: event.dayOfWeek,
    icon: event.eventIcon,
    month: event.month,
    termsDate: event.termsDate,
    termsSession: event.termsSession,
  }));

 
  const getTermSession = (termData) => {
    if (termData.length > 0) {
      const sessionItem = termData.find(t => t.termsSession);
      return sessionItem ? sessionItem.termsSession : '';
    }
    return '';
  };

  const stats = useMemo(() => ({
    totalHolidays: calendarData.holidays.length,
    totalEvents: calendarData.events.length,
    totalTerms: calendarData.terms.length,
    totalExams: calendarData.terms.filter(t => 
      t.title.includes('Periodic') || 
      t.title.includes('Exam') || 
      t.title.includes('Test')
    ).length,
    sdgCoverage: new Set(calendarData.events.map(e => e.sdgTheme).filter(Boolean)).size,
    categories: new Set(calendarData.events.map(e => e.ptmCategory).filter(Boolean)).size,
  }), [calendarData]);

  if (loading) {
    return (
      <div className="academicCalendarPage">
        <div className="loading-container">
          <div className="loader-spinner"></div>
          <p>Loading Academic Calendar...</p>
          <span className="loading-sub">Fetching latest updates</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="academicCalendarPage">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="academicCalendarPage">
        <div className="academic-calendar">
          {/* HERO - Dynamically from API */}
          <div className="hero">
            <div className="school-badge">
              <span className="badge-dot"></span>
              {calendarData.rawData?.field_meta_title || 'Academic Year 2026–27'} | Bal Bharati Public School, Dwarka
            </div>
            <h2>Academic <span>Calendar</span></h2>
            <p>
              {calendarData.rawData?.field_meta_description || 
               'Complete month-wise schedule of events, holidays, PTMs, and special activities.'}
            </p>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-num">12</div>
                <div className="stat-lbl">Months</div>
              </div>
              <div className="stat">
                <div className="stat-num">{stats.totalHolidays}</div>
                <div className="stat-lbl">Holidays</div>
              </div>
              <div className="stat">
                <div className="stat-num">{stats.totalExams}</div>
                <div className="stat-lbl">Exams</div>
              </div>
              <div className="stat">
                <div className="stat-num">{stats.totalEvents}</div>
                <div className="stat-lbl">Events</div>
              </div>
              <div className="stat">
                <div className="stat-num">{stats.sdgCoverage}</div>
                <div className="stat-lbl">SDG Themes</div>
              </div>
            </div>
          </div>

          {/* Year Selector
          <div className="year-selector">
            <button 
              onClick={() => setSelectedYear(2025)}
              className={selectedYear === 2025 ? 'active' : ''}
            >
              2025-26
            </button>
            <button 
              onClick={() => setSelectedYear(2026)}
              className={selectedYear === 2026 ? 'active' : ''}
            >
              2026-27
            </button>
          </div> */}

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
                    {console.log('Rendering tab:', tab, 'with stats:', stats) || null}
                    {tab.label}
                   
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="section-calendar">
            {/* TERMS OVERVIEW TAB - Dynamic from API */}
            {activeTab === "terms" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <FaAlignLeft />
                  </div>
                  <div>
                    <h2>{termsView?.title || 'Terms Overview'}</h2>
                    <p>{termsView?.description || 'Academic year divided into two structured terms with key milestones'}</p>
                  </div>
                </div>

                <div className="term-grid">
                  {/* Term 1 */}
                  <div className="term-card blue">
                    <div className="term-top-shape"></div>
                    <div className="term-header">
                      <span className="term-small">FIRST TERM</span>
                      <h3>Term I</h3>
                      <p>📅 {getTermSession(term1Data) || 'April - September'}</p>
                    </div>
                    {console.log('Rendering Term 1 Data:', term1Data)}
                    <div className="term-body">
                      {term1Data.map((term, index) => (
                        <div key={index} className="term-row">
                          <span>{term.title}</span>
                          <strong>{term.termsDate || term.month || ''}</strong>
                        </div>
                      ))}
                      {/* <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">~120 Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Assessments</span>
                        <strong className="term-pill yellow">2-3 Tests</strong>
                      </div> */}
                      <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">
                          {term1WorkingDays} Days
                        </strong>
                      </div>

                      <div className="term-row">
                        <span>📝 Assessments</span>
                        <strong className="term-pill yellow">
                          {term1Assessments} Tests
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Term 2 */}
                  <div className="term-card green">
                    <div className="term-top-shape"></div>
                    <div className="term-header">
                      <span className="term-small">SECOND TERM</span>
                      <h3>Term II</h3>
                      <p>📅 {getTermSession(term2Data) || 'October - March'}</p>
                    </div>
                    <div className="term-body">
                      {term2Data.map((term, index) => (
                        <div key={index} className="term-row">
                          <span>{term.title}</span>
                          <strong>{term.termsDate || term.month || ''}</strong>
                        </div>
                      ))}
                      {/* <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">~125 Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Assessments</span>
                        <strong className="term-pill yellow">2-3 Tests</strong>
                      </div> */}
                      <div className="term-row">
                      <span>📊 Working Days</span>
                      <strong className="term-pill green">
                        {term2WorkingDays} Days
                      </strong>
                    </div>

                    <div className="term-row">
                      <span>📝 Assessments</span>
                      <strong className="term-pill yellow">
                        {term2Assessments} Tests
                      </strong>
                    </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="term-card orange">
                    <div className="term-arrow">❯</div>
                    <div className="term-header">
                      <span className="term-small">FULL YEAR SUMMARY</span>
                      {/* <h3>2026–27</h3> */}
                      {calendarData.rawData?.field_meta_title}
                      {/* <p>📅 April 2026 – March 2027</p> */}
                      <p>
                        📅 {
                          [...calendarData.terms]
                            .find(t => t.termsSession)?.termsSession ||
                          "Academic Session"
                        }
                      </p>
                    </div>
                    <div className="term-body">
                    
                          <div className="term-row">
                            <span>📅 Total Working Days</span>
                            <strong className="term-pill green">
                              {totalWorkingDays} Days
                            </strong>
                          </div>
                      <div className="term-row">
                        <span>🎉 Total Holidays</span>
                        <strong>{stats.totalHolidays}+ Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Examinations</span>
                        <strong>{stats.totalExams} Assessments</strong>
                      </div>
                      <div className="term-row">
                        <span>🎭 Events & Activities</span>
                        <strong>{stats.totalEvents}+ Events</strong>
                      </div>
                      {/* <div className="term-row">
                        <span>🌍 SDG Themes</span>
                        <strong>{stats.sdgCoverage} Themes</strong>
                      </div> */}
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
                        {month.shortName}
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

                {/* Month Events List */}
                <div className="month-events-list">
                  <h4>📋 Events in {currentMonth?.name}</h4>
                  {currentMonth?.monthEvents?.length > 0 ? (
                    <div className="month-events-grid">
                      {currentMonth.monthEvents.map((event, idx) => (
                        <div key={idx} className="month-event-item">
                          <span className="me-date">{event.day}</span>
                          <span className="me-title">{event.title}</span>
                          {event.sdgTheme && (
                            <span className="me-sdg">{event.sdgTheme}</span>
                          )}
                          {event.dateDisplay && (
                            <span className="me-date-display">{event.dateDisplay}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-events">No events this month</p>
                  )}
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
                    <span className="legend-item">
                      <span className="legend-box event-box"></span>
                      Event
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* HOLIDAYS TAB - Dynamic from API */}
            {activeTab === "holidays" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <MdOutlineHolidayVillage />
                  </div>
                  <div>
                    <h2>{holidaysView?.title || 'Holidays & Breaks'}</h2>
                    <p>{holidaysView?.description || 'Gazetted holidays, religious observances & school vacations'}</p>
                  </div>
                </div>

                {/* Dynamic Filters */}
                <div className="holiday-filter">
                  <button
                    className={`holiday-filter-btn ${activeHolidayFilter === "all" ? "active" : ""}`}
                    onClick={() => setActiveHolidayFilter("all")}
                  >
                    All ({holidayData.length})
                  </button>
                  {[...new Set(holidayData.map(h => h.type))].filter(t => t !== 'general').map(type => (
                    <button
                      key={type}
                      className={`holiday-filter-btn ${activeHolidayFilter === type ? "active" : ""}`}
                      onClick={() => setActiveHolidayFilter(type)}
                    >
                      {type === 'national' ? '🇮🇳 National' : 
                       type === 'religious' ? '🙏 Religious' : 
                       type === 'break' ? '🏖️ Breaks' : type}
                    </button>
                  ))}
                </div>

                {/* Holiday Grid */}
                <div className="holiday-grid">
                  {holidayData
                    .filter(item => {
                      if (activeHolidayFilter === "all") return true;
                      return item.type === activeHolidayFilter;
                    })
                    .map((item, index) => (
                      <div key={index} className={`holiday-card ${item.type}`} style={{ 
                        borderLeft: `4px solid ${item.color}`
                      }}>
                        <div className="holiday-date">
                          <h3>{item.date}</h3>
                          <span>{item.month}</span>
                          <span className="holiday-day">{item.dayOfWeek}</span>
                          {item.termsDate && (
                            <span className="holiday-terms-date">{item.termsDate}</span>
                          )}
                        </div>
                        <div className="holiday-content">
                          <h4>{item.title}</h4>
                          {item.description && <p className="holiday-desc">{item.description}</p>}
                          <div className="holiday-meta">
                            <span>{item.icon}</span>
                            {console.log('Rendering holiday item:', item) || null}
                            {item.sdg && <span className="holiday-sdg">{item.sdg}</span>}
                            {item.termsSession && (
                              <span className="holiday-session">{item.termsSession}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                {holidayData.length === 0 && (
                  <div className="no-data-message">
                    <p>No holidays found for this academic year.</p>
                  </div>
                )}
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
                    <span className="term-icon">📘</span>
                    TERM I – APRIL TO SEPTEMBER 2026
                  </div>
                  <div className="exam-timeline-inner">
                    {calendarData.terms
                      .filter(term => term.term === 'Term1' && 
                        (term.title.includes('Periodic') || 
                         term.title.includes('Exam') || 
                         term.title.includes('Test')))
                      .map((term, index) => (
                        <div key={index} className="exam-item blue">
                          <div className="exam-dot"></div>
                          <div className="exam-card">
                            <h3>{term.title}</h3>
                            <div className="exam-meta">
                              <span><FaRegCalendarAlt /> {term.termsDate || term.month || term.dateDisplay || ''}</span>
                              <span>🏫 All Classes</span>
                              <span>📚 All Subjects</span>
                            </div>
                            {term.termsSession && (
                              <div className="exam-session">{term.termsSession}</div>
                            )}
                            {term.description && (
                              <div className="exam-desc">{term.description}</div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>

                  <div className="exam-term-title">
                    <span className="term-icon">📗</span>
                    TERM II – OCTOBER 2026 TO MARCH 2027
                  </div>
                  <div className="exam-timeline-inner">
                    {calendarData.terms
                      .filter(term => term.term === 'Term2' && 
                        (term.title.includes('Periodic') || 
                         term.title.includes('Exam') || 
                         term.title.includes('Test')))
                      .map((term, index) => (
                        <div key={index} className="exam-item purple">
                          <div className="exam-dot"></div>
                          <div className="exam-card">
                            <h3>{term.title}</h3>
                            <div className="exam-meta">
                              <span><FaRegCalendarAlt /> {term.termsDate || term.month || term.dateDisplay || ''}</span>
                              <span>🏫 All Classes</span>
                              <span>📚 All Subjects</span>
                            </div>
                            {term.termsSession && (
                              <div className="exam-session">{term.termsSession}</div>
                            )}
                            {term.description && (
                              <div className="exam-desc">{term.description}</div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* EVENTS & PTMS TAB - Dynamic from API */}
            {activeTab === "events" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon">
                    <MdOutlineEmojiEvents />
                  </div>
                  <div>
                    <h2>{eventsView?.title || 'Events & PTMs'}</h2>
                    <p>{eventsView?.description || 'Special weeks, inter-school events, PTMs and celebrations'}</p>
                  </div>
                </div>

                {/* Dynamic Filters */}
                <div className="holiday-filter">
                  <button
                    className={`holiday-filter-btn ${activeEventFilter === "all" ? "active" : ""}`}
                    onClick={() => setActiveEventFilter("all")}
                  >
                    All ({eventData.length})
                  </button>
                  {[...new Set(eventData.map(e => e.type))].filter(t => t !== 'general').map(type => (
                    <button
                      key={type}
                      className={`holiday-filter-btn ${activeEventFilter === type ? "active" : ""}`}
                      onClick={() => setActiveEventFilter(type)}
                    >
                      {type === 'ptm' ? '🧑‍🏫 PTMs' : 
                       type === 'inter' ? '🏆 Inter-School' : 
                       type === 'week' ? '📅 Special Weeks' :
                       type === 'celebration' ? '🎉 Celebrations' : type}
                    </button>
                  ))}
                </div>

                {/* Event Grid */}
                <div className="event-grid">
                  {eventData.length > 0 ? (
                    eventData
                      .filter(item => {
                        if (activeEventFilter === "all") return true;
                        return item.type === activeEventFilter;
                      })
                      .map((item, index) => (
                        <div key={index} className={`event-card ${item.type}`} style={{
                          borderTop: `4px solid ${item.color}`
                        }}>
                          <div className="event-header">
                            <div className="event-tag" style={{ background: item.color }}>
                              {item.icon} {item.tag}
                            </div>
                            {/* {item.sdg && (
                              <span className="event-sdg">{item.sdg}</span>
                            )} */}
                          </div>
                          <h3>{item.title}</h3>
                          <div className="event-date">
                            <FaRegCalendarAlt /> {item.date}
                            <span className="event-day">{item.dayOfWeek}</span>
                          </div>
                          <div className="event-meta">
                            <span>🏫 {item.cls}</span>
                            <span>📅 {item.month}</span>
                            {item.termsDate && <span>📋 {item.termsDate}</span>}
                          </div>
                          {item.desc && (
                            <div className="event-desc">👨‍🏫 {item.desc}</div>
                          )}
                          {item.termsSession && (
                            <div className="event-session">{item.termsSession}</div>
                          )}
                        </div>
                      ))
                  ) : (
                    <div className="no-events-message">
                      <div className="no-events-icon">🎯</div>
                      <p>No events found for the selected period.</p>
                      <p className="sub-text">Check back later for upcoming events and activities.</p>
                    </div>
                  )}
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