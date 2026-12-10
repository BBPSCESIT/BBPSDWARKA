import React, { useState, useEffect, useMemo } from 'react';
import './AcademicCalendar.css';
import { FaRegCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoKeySharp } from "react-icons/io5";
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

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

// Academic months order (April to March)
const ACADEMIC_MONTHS = [
  { name: "April", month: 3, yearOffset: 0 },
  { name: "May", month: 4, yearOffset: 0 },
  { name: "June", month: 5, yearOffset: 0 },
  { name: "July", month: 6, yearOffset: 0 },
  { name: "August", month: 7, yearOffset: 0 },
  { name: "September", month: 8, yearOffset: 0 },
  { name: "October", month: 9, yearOffset: 0 },
  { name: "November", month: 10, yearOffset: 0 },
  { name: "December", month: 11, yearOffset: 0 },
  { name: "January", month: 0, yearOffset: 1 },
  { name: "February", month: 1, yearOffset: 1 },
  { name: "March", month: 2, yearOffset: 1 }
];

const getCurrentAcademicMonth = () => {
  const currentMonth = new Date().getMonth();
  if (currentMonth >= 3) return currentMonth - 3;
  return currentMonth + 9;
};

// ---------- Helper functions ----------
const MONTH_MAP = {
  'January': 0, 'February': 1, 'March': 2, 'April': 3,
  'May': 4, 'June': 5, 'July': 6, 'August': 7,
  'September': 8, 'October': 9, 'November': 10, 'December': 11
};

// Parse term session string like "April 2025 – September 2025"
const parseTermSession = (sessionStr) => {
  if (!sessionStr) return null;
  const parts = sessionStr.split(/[–\-—]/).map(s => s.trim());
  if (parts.length !== 2) return null;
  
  const startParts = parts[0].split(' ');
  const endParts = parts[1].split(' ');
  if (startParts.length < 2 || endParts.length < 2) return null;
  
  const startMonth = startParts[0];
  const startYear = parseInt(startParts[1]);
  const endMonth = endParts[0];
  const endYear = parseInt(endParts[1]);
  
  if (!(startMonth in MONTH_MAP) || !(endMonth in MONTH_MAP)) return null;
  
  return { 
    startMonth: MONTH_MAP[startMonth], 
    startYear, 
    endMonth: MONTH_MAP[endMonth], 
    endYear,
    startDisplay: parts[0],
    endDisplay: parts[1]
  };
};

// Get start and end Date objects for a session
const getSessionStartEnd = (sessionStr) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return null;
  const startDate = new Date(parsed.startYear, parsed.startMonth, 1);
  const endDate = new Date(parsed.endYear, parsed.endMonth + 1, 0);
  return { startDate, endDate };
};

// Count days between two dates (inclusive)
const daysBetweenInclusive = (date1, date2) => {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.abs(date2 - date1);
  return Math.round(diff / msPerDay) + 1; // +1 to include both start and end
};

// Count days between two dates (exclusive of end)
const daysBetweenExclusive = (date1, date2) => {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.abs(date2 - date1);
  return Math.round(diff / msPerDay) - 1; // subtract 1 to exclude end date
};

// Get the end of academic year: March 31 of the year that Term II ends
const getAcademicYearEnd = (term2EndDate) => {
  const year = term2EndDate.getFullYear();
  return new Date(year, 2, 31); // March 31
};

// Get full academic session by combining Term1 start and Term2 end
const getFullAcademicSession = (term1Data, term2Data) => {
  const term1Session = term1Data.find(t => t.termsSession)?.termsSession || '';
  const term2Session = term2Data.find(t => t.termsSession)?.termsSession || '';
  
  const parsed1 = parseTermSession(term1Session);
  const parsed2 = parseTermSession(term2Session);
  
  if (parsed1 && parsed2) {
    return `${parsed1.startDisplay} – ${parsed2.endDisplay}`;
  }
  
  if (term1Session) return term1Session;
  if (term2Session) return term2Session;
  return 'Academic Session';
};

// Calculate working days (Mon-Fri minus holidays)
const calculateWorkingDays = (sessionStr, holidays) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return 0;
  const { startMonth, startYear, endMonth, endYear } = parsed;
  const startDate = new Date(startYear, startMonth, 1);
  const endDate = new Date(endYear, endMonth + 1, 0);

  const holidaySet = new Set();
  holidays.forEach(h => {
    if (h.date) {
      const dateStr = h.date.toISOString().slice(0, 10);
      holidaySet.add(dateStr);
    }
  });

  let workingDays = 0;
  const current = new Date(startDate);
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    const isWeekday = dayOfWeek !== 0 && dayOfWeek !== 6;
    const dateStr = current.toISOString().slice(0, 10);
    const isHoliday = holidaySet.has(dateStr);
    if (isWeekday && !isHoliday) {
      workingDays++;
    }
    current.setDate(current.getDate() + 1);
  }
  return workingDays;
};

// Count holidays that fall on weekdays (Mon-Fri)
const countWeekdayHolidays = (sessionStr, holidays) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return 0;
  const { startMonth, startYear, endMonth, endYear } = parsed;
  const startDate = new Date(startYear, startMonth, 1);
  const endDate = new Date(endYear, endMonth + 1, 0);
  let count = 0;
  
  holidays.forEach(h => {
    if (h.date && h.date >= startDate && h.date <= endDate) {
      const dayOfWeek = h.date.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        count++;
      }
    }
  });
  return count;
};

// Count Sundays in session
const countSundaysInSession = (sessionStr) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return 0;
  const { startMonth, startYear, endMonth, endYear } = parsed;
  const startDate = new Date(startYear, startMonth, 1);
  const endDate = new Date(endYear, endMonth + 1, 0);
  let count = 0;
  const current = new Date(startDate);
  while (current <= endDate) {
    if (current.getDay() === 0) count++;
    current.setDate(current.getDate() + 1);
  }
  return count;
};
// -------------------------------------------------------------

const AcademicCalendarNewRoute = () => {
  const [activeTab, setActiveTab] = useState("terms");
  const [activeMonth, setActiveMonth] = useState(getCurrentAcademicMonth());
  const [calendarData, setCalendarData] = useState({
    holidays: [],
    terms: [],
    events: [],
    exams: [],
    viewData: [],
    rawData: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeHolidayFilter, setActiveHolidayFilter] = useState("all");
  const [activeEventFilter, setActiveEventFilter] = useState("all");
  const [selectedYear, setSelectedYear] = useState(2025);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getAllData("academic-calendar-event");
        console.log('📡 API Response:', response);
        
        if (response.data && response.data[0] && response.data[0].view) {
          const views = response.data[0].view;
          let holidays = [];
          let terms = [];
          let events = [];
          let exams = [];
          let viewData = [];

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
                if (view.field_event === 'Holidays' || view.field_event === 'Holidays & Breaks') {
                  const holiday = processHolidayItem(item);
                  holidays.push(holiday);
                  viewData[viewData.length - 1].items.push(holiday);
                } else if (view.field_event === 'Terms Overview') {
                  const term = processTermItem(item);
                  terms.push(term);
                  viewData[viewData.length - 1].items.push(term);
                } else if (view.field_event === 'Events & PTMs' || view.field_event === 'Events &amp; PTMs') {
                  const event = processEventItem(item);
                  events.push(event);
                  viewData[viewData.length - 1].items.push(event);
                } else if (view.field_event === 'Examination') {
                  const exam = processExamItem(item);
                  exams.push(exam);
                  viewData[viewData.length - 1].items.push(exam);
                }
              });
            }
          });

          console.log('📊 Processed Holidays:', holidays);
          console.log('📊 Processed Terms:', terms);
          
          const termWithSession = terms.find(t => t.termsSession);
          if (termWithSession) {
            const parsed = parseTermSession(termWithSession.termsSession);
            if (parsed) {
              setSelectedYear(parsed.startYear);
            }
          }

          setCalendarData({ 
            holidays, 
            terms, 
            events,
            exams,
            viewData,
            rawData: response.data[0]
          });
        }
        setError(null);
      } catch (err) {
        console.error('❌ Error fetching calendar data:', err);
        setError('Failed to load calendar data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Helper functions to process items
  const processHolidayItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    return {
      id: item.id,
      title: item.field_title_calendar || '',
      description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
      date: date,
      dateDisplay: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      dateShort: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : '',
      month: item.field_month || '',
      holidayCategory: item.field_holiday_category || 'General',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#ed3737',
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
      dateDisplay: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      month: item.field_month || '',
      term: item.field_terms || '',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#2c74c0',
      sdgTheme: item.field_sdg_theme || '',
      termsDate: item.field_terms_date || '',
      termsSession: item.field_terms_session || '',
      holidayCategory: item.field_holiday_category || '',
      ptmCategory: item.field_ptm_category || '',
      workingDays: Number(item.field_working_days || 0),
    };
  };

  const processExamItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    return {
      id: item.id,
      title: item.field_title_calendar || '',
      description: item.field_description_calendar?.replace(/<[^>]*>/g, '') || '',
      date: date,
      dateDisplay: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      month: item.field_month || '',
      academicSession: item.field_academic_session || '',
      eventColor: item.field_event_color || '#E67E22',
      sdgTheme: item.field_sdg_theme || '',
      termsDate: item.field_terms_date || '',
      termsSession: item.field_terms_session || '',
      ptmCategory: item.field_ptm_category || '',
    };
  };

  const processEventItem = (item) => {
    const dateStr = item.field_event_date || '';
    const dateMatch = dateStr.match(/datetime="([^"]+)"/);
    const date = dateMatch ? new Date(dateMatch[1]) : null;
    let classInfo = 'All Classes';
    const description = item.field_description_calendar?.replace(/<[^>]*>/g, '') || '';
    const classMatch = description.match(/Classes?\s+([IVXLCDM]+(?:\s*[–\-]\s*[IVXLCDM]+)?)/i);
    if (classMatch) classInfo = classMatch[1];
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
      dateDisplay: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      dateShort: date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : '',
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

  const getViewData = (title) => {
    if (!calendarData.viewData || calendarData.viewData.length === 0) return null;
    let view = calendarData.viewData.find(v => v.title === title);
    if (view) return view;
    view = calendarData.viewData.find(v => v.title?.toLowerCase() === title?.toLowerCase());
    if (view) return view;
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('holiday')) {
      view = calendarData.viewData.find(v => v.title?.toLowerCase().includes('holiday'));
    } else if (lowerTitle.includes('term')) {
      view = calendarData.viewData.find(v => v.title?.toLowerCase().includes('term'));
    } else if (lowerTitle.includes('event') || lowerTitle.includes('ptm')) {
      view = calendarData.viewData.find(v => v.title?.toLowerCase().includes('event') || v.title?.toLowerCase().includes('ptm'));
    } else if (lowerTitle.includes('exam') || lowerTitle.includes('examination')) {
      view = calendarData.viewData.find(v => v.title?.toLowerCase().includes('exam') || v.title?.toLowerCase().includes('examination'));
    }
    return view || null;
  };

  // Generate calendar months (academic year order)
  const generateMonths = (holidays, events, exams, year) => {
    const months = ACADEMIC_MONTHS.map((m) => {
      const actualYear = year + m.yearOffset;
      return {
        name: `${m.name} ${actualYear}`,
        shortName: m.name.substring(0, 3),
        monthNumber: m.month,
        year: actualYear,
        startDay: new Date(actualYear, m.month, 1).getDay(),
        days: new Date(actualYear, m.month + 1, 0).getDate(),
        events: {},
        holidays: [],
        exams: [],
        vacation: [],
        spans: [],
        monthEvents: []
      };
    });

    const getAcademicMonthIndex = (date) => {
      const month = date.getMonth();
      if (month >= 3) return month - 3;
      return month + 9;
    };

    holidays.forEach(holiday => {
      if (holiday.date) {
        const monthKey = getAcademicMonthIndex(holiday.date);
        const day = holiday.date.getDate();
        if (months[monthKey]) {
          if (!months[monthKey].events[day]) months[monthKey].events[day] = [];
          months[monthKey].events[day].push({
            t: holiday.title,
            c: holiday.eventColor || '#FF6B6B',
            type: 'holiday',
            sdg: holiday.sdgTheme,
            category: holiday.holidayCategory
          });
          months[monthKey].holidays.push(day);
          months[monthKey].monthEvents.push({ day, ...holiday, eventType: 'holiday', dateDisplay: holiday.dateDisplay });
        }
      }
    });

    events.forEach(event => {
      if (event.date) {
        const monthKey = getAcademicMonthIndex(event.date);
        const day = event.date.getDate();
        if (months[monthKey]) {
          if (!months[monthKey].events[day]) months[monthKey].events[day] = [];
          months[monthKey].events[day].push({
            t: event.title,
            c: event.eventColor || '#4A90D9',
            type: 'event',
            sdg: event.sdgTheme,
            category: event.ptmCategory,
            icon: event.eventIcon
          });
          months[monthKey].monthEvents.push({ day, ...event, eventType: 'event', dateDisplay: event.dateDisplay });
        }
      }
    });

    exams.forEach(exam => {
      if (exam.date) {
        const monthKey = getAcademicMonthIndex(exam.date);
        const day = exam.date.getDate();
        if (months[monthKey]) {
          if (!months[monthKey].events[day]) months[monthKey].events[day] = [];
          months[monthKey].events[day].push({
            t: exam.title,
            c: '#E67E22',
            type: 'exam',
            icon: '📝'
          });
          months[monthKey].exams.push(day);
          months[monthKey].monthEvents.push({ day, ...exam, eventType: 'exam' });
        }
      }
    });

    return months;
  };

  // Find term data
  const term1Data = calendarData.terms.filter(term => term.term === 'Term1');
  const term2Data = calendarData.terms.filter(term => term.term === 'Term2');

  // Get session strings
  const getTermSessionString = (termData) => {
    const term = termData.find(t => t.termsSession);
    return term ? term.termsSession : '';
  };

  const term1Session = getTermSessionString(term1Data);
  const term2Session = getTermSessionString(term2Data);

  // Get full academic session by combining Term1 start and Term2 end
  const fullAcademicSession = useMemo(() => {
    return getFullAcademicSession(term1Data, term2Data);
  }, [term1Data, term2Data]);

  // Determine the year from term session
  const getTermYear = (termData) => {
    const sessionStr = getTermSessionString(termData);
    const parsed = parseTermSession(sessionStr);
    return parsed ? parsed.startYear : 2025;
  };

  const termYear1 = getTermYear(term1Data);
  const calendarYear = termYear1 || 2025;

  // ----- Compute all term stats using the holidays from API -----
  console.log('📋 Term1 Session:', term1Session);
  console.log('📋 Term2 Session:', term2Session);
  console.log('📋 Full Academic Session:', fullAcademicSession);
  console.log('📋 Total Holidays in API:', calendarData.holidays.length);

  const term1WorkingDays = useMemo(() => {
    return term1Session ? calculateWorkingDays(term1Session, calendarData.holidays) : 0;
  }, [term1Session, calendarData.holidays]);

  const term1Holidays = useMemo(() => {
    return term1Session ? countWeekdayHolidays(term1Session, calendarData.holidays) : 0;
  }, [term1Session, calendarData.holidays]);

  const term1Sundays = useMemo(() => {
    return term1Session ? countSundaysInSession(term1Session) : 0;
  }, [term1Session]);

  const term1TotalDays = term1WorkingDays + term1Holidays + term1Sundays;

  const term2WorkingDays = useMemo(() => {
    return term2Session ? calculateWorkingDays(term2Session, calendarData.holidays) : 0;
  }, [term2Session, calendarData.holidays]);

  const term2Holidays = useMemo(() => {
    return term2Session ? countWeekdayHolidays(term2Session, calendarData.holidays) : 0;
  }, [term2Session, calendarData.holidays]);

  const term2Sundays = useMemo(() => {
    return term2Session ? countSundaysInSession(term2Session) : 0;
  }, [term2Session]);

  const term2TotalDays = term2WorkingDays + term2Holidays + term2Sundays;

  // ----- Compute break between terms and vacation after Term II -----
  const term1Range = term1Session ? getSessionStartEnd(term1Session) : null;
  const term2Range = term2Session ? getSessionStartEnd(term2Session) : null;

  let breakBetween = 0;
  let vacationAfter = 0;
  let fullYearTotal = 0;
  let fullYearStart = null;
  let fullYearEnd = null;

  if (term1Range && term2Range) {
    const term1End = term1Range.endDate;
    const term2Start = term2Range.startDate;
    // Break between Term I end and Term II start (days after term1End until day before term2Start)
    if (term2Start > term1End) {
      // days between exclusive
      const diff = Math.abs(term2Start - term1End);
      breakBetween = Math.round(diff / (24 * 60 * 60 * 1000)) - 1;
      if (breakBetween < 0) breakBetween = 0;
    }

    // Vacation after Term II until March 31
    const term2End = term2Range.endDate;
    const yearEnd = getAcademicYearEnd(term2End);
    if (yearEnd > term2End) {
      // days from day after term2End to March 31 inclusive
      const diff = Math.abs(yearEnd - term2End);
      vacationAfter = Math.round(diff / (24 * 60 * 60 * 1000)); // includes March 31? Actually diff + 1 would include both, but we want days after term2End up to and including March 31. If term2End is March 31, vacationAfter = 0.
      vacationAfter = vacationAfter; // let's keep as is; if term2End is March 30, diff = 1, so vacationAfter = 1 (March 31). Good.
    }

    // Full year start and end
    fullYearStart = term1Range.startDate;
    fullYearEnd = yearEnd;
    // Total days from start to end inclusive
    if (fullYearStart && fullYearEnd) {
      fullYearTotal = daysBetweenInclusive(fullYearStart, fullYearEnd);
    }
  } else {
    // Fallback: sum of all parts
    fullYearTotal = term1TotalDays + breakBetween + term2TotalDays + vacationAfter;
  }

  // Additional break/vacation calculations for display
  // console.log('📊 Break between:', breakBetween);
  // console.log('📊 Vacation after:', vacationAfter);
  // console.log('📊 Full year total:', fullYearTotal);

  // Total stats for working days, holidays, etc. (only within terms)
  const totalWorkingDays = term1WorkingDays + term2WorkingDays;
  const totalHolidays = term1Holidays + term2Holidays;
  const totalSundays = term1Sundays + term2Sundays;

  const term1Assessments = term1Data.filter(item =>
    item.title?.toLowerCase().includes("test") ||
    item.title?.toLowerCase().includes("exam") ||
    item.title?.toLowerCase().includes("assessment") ||
    item.title?.toLowerCase().includes("periodic")
  ).length;

  const term2Assessments = term2Data.filter(item =>
    item.title?.toLowerCase().includes("test") ||
    item.title?.toLowerCase().includes("exam") ||
    item.title?.toLowerCase().includes("assessment") ||
    item.title?.toLowerCase().includes("periodic")
  ).length;

  const getTermSessionDisplay = (termData) => {
    const session = getTermSessionString(termData);
    return session || 'Academic Session';
  };

  // Generate months with the correct year
  const MONTHS = generateMonths(
    calendarData.holidays, 
    calendarData.events, 
    calendarData.exams, 
    calendarYear
  );
  const currentMonth = MONTHS[activeMonth] || MONTHS[0];

  const renderCalendar = () => {
    if (!currentMonth) return null;
    const cells = [];
    for (let i = 0; i < currentMonth.startDay; i++) {
      cells.push(<div key={`empty-${i}`} className="cal-cell empty"></div>);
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
              return <div key={idx} className="span-bar" style={{ background: sp.c }}>{sp.label}</div>;
            }
            return null;
          })}
          {dayEvents.map((ev, idx) => (
            <div key={idx} className={`ev-item ${ev.type}`} style={{ borderLeft: `3px solid ${ev.c}`, background: `${ev.c}80` }}>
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

  // View data for headers
  const holidaysView = getViewData('Holidays');
  const termsView = getViewData('Terms Overview');
  const eventsView = getViewData('Events & PTMs');
  const examsView = getViewData('Examination');

  // Prepare display data
  const holidayData = calendarData.holidays.map(holiday => ({
    date: holiday.date?.getDate() || '',
    month: holiday.date ? holiday.date.toLocaleString('en-US', { month: 'short' }).toUpperCase() + ` '${holiday.date.getFullYear().toString().slice(-2)}` : '',
    fullDate: holiday.dateDisplay || '',
    title: holiday.title,
    description: holiday.description,
    type: holiday.holidayCategory?.toLowerCase() || 'general',
    color: holiday.eventColor || '#FF6B6B',
    icon: holiday.holidayCategory === 'National' ? '🇮🇳 National' : holiday.holidayCategory === 'Religious' ? '🙏' : '📅',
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

  const examData = calendarData.exams.map(exam => ({
    title: exam.title,
    date: exam.dateDisplay || '',
    month: exam.month,
    description: exam.description,
    color: exam.eventColor || '#E67E22',
    termsDate: exam.termsDate,
    termsSession: exam.termsSession,
  }));

  const stats = useMemo(() => ({
    totalHolidays: calendarData.holidays.length,
    totalEvents: calendarData.events.length,
    totalTerms: calendarData.terms.length,
    totalExams: calendarData.exams.length,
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
          <button onClick={() => window.location.reload()} className="retry-btn">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags
        title={calendarData?.rawData?.field_meta_title ?? calendarData?.rawData?.title}
        description={calendarData?.rawData?.field_meta_description ?? undefined}
        keywords={calendarData?.rawData?.field_meta_keywords ?? undefined}
        canonicalUrl={calendarData?.rawData?.field_canonical_url ?? undefined}
        ogType={calendarData?.rawData?.field_og_type ?? "website"}
        ogTitle={calendarData?.rawData?.field_og_title ?? calendarData?.rawData?.title}
        ogDescription={calendarData?.rawData?.field_og_description ?? undefined}
        ogUrl={calendarData?.rawData?.field_og_url ?? undefined}
        ogImage={calendarData?.rawData?.field_og_image_url ? `${constants.Image_BASE_URL}${calendarData.rawData.field_og_image_url}` : undefined}
        schema={calendarData?.rawData?.field_og_scheema_code ?? undefined}
      />
      <div className="academicCalendarPage">
        <div className="academic-calendar">
          {/* HERO */}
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
              <div className="stat"><div className="stat-num">12</div><div className="stat-lbl">Months</div></div>
              <div className="stat"><div className="stat-num">{stats.totalHolidays}</div><div className="stat-lbl">Holidays</div></div>
              <div className="stat"><div className="stat-num">{stats.totalExams}</div><div className="stat-lbl">Exams</div></div>
              <div className="stat"><div className="stat-num">{stats.totalEvents}</div><div className="stat-lbl">Events</div></div>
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
            {/* TERMS OVERVIEW */}
            {activeTab === "terms" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon"><FaAlignLeft /></div>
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
                      <p>📅 {getTermSessionDisplay(term1Data)}</p>
                    </div>
                    <div className="term-body">
                      {term1Data.map((term, index) => (
                        <div key={index} className="term-row">
                          <span>{term.title}</span>
                          <strong>{term.termsDate || term.month || ''}</strong>
                        </div>
                      ))}
                      <div className="term-row">
                        <span>📅 Total Days</span>
                        <strong className="term-pill blue">{term1TotalDays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>🎉 Holidays (weekdays)</span>
                        <strong className="term-pill yellow">{term1Holidays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📆 Sundays</span>
                        <strong className="term-pill purple">{term1Sundays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">{term1WorkingDays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Assessments</span>
                        <strong className="term-pill yellow">{term1Assessments} Tests</strong>
                      </div>
                    </div>
                  </div>

                  {/* Term 2 */}
                  <div className="term-card green">
                    <div className="term-top-shape"></div>
                    <div className="term-header">
                      <span className="term-small">SECOND TERM</span>
                      <h3>Term II</h3>
                      <p>📅 {getTermSessionDisplay(term2Data)}</p>
                    </div>
                    <div className="term-body">
                      {term2Data.map((term, index) => (
                        <div key={index} className="term-row">
                          <span>{term.title}</span>
                          <strong>{term.termsDate || term.month || ''}</strong>
                        </div>
                      ))}
                      <div className="term-row">
                        <span>📅 Total Days</span>
                        <strong className="term-pill blue">{term2TotalDays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>🎉 Holidays (weekdays)</span>
                        <strong className="term-pill yellow">{term2Holidays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📆 Sundays</span>
                        <strong className="term-pill purple">{term2Sundays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📊 Working Days</span>
                        <strong className="term-pill green">{term2WorkingDays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Assessments</span>
                        <strong className="term-pill yellow">{term2Assessments} Tests</strong>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="term-card orange">
                    <div className="term-arrow">❯</div>
                    <div className="term-header">
                      <span className="term-small">FULL YEAR SUMMARY</span>
                      <h3>{calendarData.rawData?.field_meta_title || 'Academic Year'}</h3>
                      <p>📅 {fullAcademicSession}</p>
                    </div>
                    <div className="term-body">
                      
                      <div className="term-row" >
                        <span>📅 Total Academic Year</span>
                        <strong className="term-pill green">{fullYearTotal} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📊 Working Days (in terms)</span>
                        <strong className="term-pill green">{totalWorkingDays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>🎉 Holidays (weekdays, in terms)</span>
                        <strong>{totalHolidays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📆 Sundays (in terms)</span>
                        <strong>{totalSundays} Days</strong>
                      </div>
                      <div className="term-row">
                        <span>📝 Examinations</span>
                        <strong>{stats.totalExams} Assessments</strong>
                      </div>
                      <div className="term-row">
                        <span>🎭 Events & Activities</span>
                        <strong>{stats.totalEvents}+ Events</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CALENDAR */}
            {activeTab === "calendar" && (
              <div className="container">
                <div className="cal-nav">
                  <div className="sec-head">
                    <div className="sec-icon"><FaRegCalendarAlt /></div>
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
                    <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                  </div>
                  <div className="cal-body">{renderCalendar()}</div>
                </div>
                <div className="month-events-list">
                  <h4>📋 Events in {currentMonth?.name}</h4>
                  {currentMonth?.monthEvents?.length > 0 ? (
                    <ul className="month-events-grid">
                      {currentMonth.monthEvents.map((event, idx) => (
                        <li key={idx} className="month-event-item">
                          {event.dateDisplay && <span className="me-date-display">{event.dateDisplay} </span>}
                          <span className="me-title">{parse(event.title)}</span>
                          {event.sdgTheme && <span className="me-sdg">{parse(event.sdgTheme)}</span>}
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
              </div>
            )}

            {/* HOLIDAYS */}
            {activeTab === "holidays" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon"><MdOutlineHolidayVillage /></div>
                  <div>
                    <h2>{holidaysView?.title || 'Holidays & Breaks'}</h2>
                    <p>{holidaysView?.description || 'Gazetted holidays, religious observances & school vacations'}</p>
                  </div>
                </div>
                <div className="holiday-filter">
                  <button className={`holiday-filter-btn ${activeHolidayFilter === "all" ? "active" : ""}`} onClick={() => setActiveHolidayFilter("all")}>All ({holidayData.length})</button>
                  {[...new Set(holidayData.map(h => h.type))].filter(t => t !== 'general').map(type => (
                    <button key={type} className={`holiday-filter-btn ${activeHolidayFilter === type ? "active" : ""}`} onClick={() => setActiveHolidayFilter(type)}>
                      {type === 'national' ? '🇮🇳 National' : type === 'religious' ? '🙏 Religious' : type === 'break' ? '🏖️ Breaks' : type}
                    </button>
                  ))}
                </div>
                <div className="holiday-grid">
                  {holidayData.filter(item => activeHolidayFilter === "all" || item.type === activeHolidayFilter).map((item, index) => (
                    <div key={index} className={`holiday-card ${item.type}`} style={{ borderLeft: `4px solid ${item.color}` }}>
                      <div className="holiday-date">
                        <h3>{item.date}</h3>
                        <span>{item.month}</span>
                        <span className="holiday-day">{item.dayOfWeek}</span>
                        {item.termsDate && <span className="holiday-terms-date">{item.termsDate}</span>}
                      </div>
                      <div className="holiday-content">
                        <h4>{item.title}</h4>
                        {item.description && <p className="holiday-desc">{item.description}</p>}
                        <div className="holiday-meta">
                          <span>{item.icon}</span>
                          {item.sdg && <span className="holiday-sdg">{item.sdg}</span>}
                          {item.termsSession && <span className="holiday-session">{item.termsSession}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {holidayData.length === 0 && <div className="no-data-message"><p>No holidays found for this academic year.</p></div>}
              </div>
            )}

            {/* EXAMINATIONS */}
            {activeTab === "exams" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon"><FaRegNewspaper /></div>
                  <div>
                    <h2>{examsView?.title || 'Examination Schedule'}</h2>
                    <p>{examsView?.description || 'Assessment calendar for 2026–27'}</p>
                  </div>
                </div>
                <div className="exam-timeline">
                  {examData.length > 0 ? examData.map((exam, index) => (
                    <div key={index} className="exam-item" style={{ borderLeftColor: exam.color }}>
                      <div className="exam-dot" style={{ background: exam.color }}></div>
                      <div className="exam-card" style={{ borderColor: exam.color }}>
                        <h3>{exam.title}</h3>
                        <div className="exam-meta">
                          <span><FaRegCalendarAlt /> {exam.date || exam.month || 'TBD'}</span>
                          <span>📚 All Subjects</span>
                        </div>
                        {exam.description && <div className="exam-desc">{exam.description}</div>}
                        {exam.termsSession && <div className="exam-session">{exam.termsSession}</div>}
                      </div>
                    </div>
                  )) : (
                    <div className="no-data-message"><p>No examinations scheduled at this time.</p></div>
                  )}
                </div>
              </div>
            )}

            {/* EVENTS & PTMs */}
            {activeTab === "events" && (
              <div className="container">
                <div className="sec-head holiday-head">
                  <div className="sec-icon"><MdOutlineEmojiEvents /></div>
                  <div>
                    <h2>{eventsView?.title || 'Events & PTMs'}</h2>
                    <p>{eventsView?.description || 'Special weeks, inter-school events, PTMs and celebrations'}</p>
                  </div>
                </div>
                <div className="holiday-filter">
                  <button className={`holiday-filter-btn ${activeEventFilter === "all" ? "active" : ""}`} onClick={() => setActiveEventFilter("all")}>All ({eventData.length})</button>
                  {[...new Set(eventData.map(e => e.type))].filter(t => t !== 'general').map(type => (
                    <button key={type} className={`holiday-filter-btn ${activeEventFilter === type ? "active" : ""}`} onClick={() => setActiveEventFilter(type)}>
                      {type === 'ptm' ? '🧑‍🏫 PTMs' : type === 'inter' ? '🏆 Inter-School' : type === 'week' ? '📅 Special Weeks' : type === 'celebration' ? '🎉 Celebrations' : type}
                    </button>
                  ))}
                </div>
                <div className="event-grid">
                  {eventData.length > 0 ? eventData.filter(item => activeEventFilter === "all" || item.type === activeEventFilter).map((item, index) => (
                    <div key={index} className={`event-card ${item.type}`} style={{ borderTop: `4px solid ${item.color}` }}>
                      <div className="event-header">
                        <div className="event-tag" style={{ background: item.color }}>{item.icon} {item.tag}</div>
                      </div>
                      <h3>{item.title}</h3>
                      <div className="event-date"><FaRegCalendarAlt /> {item.date} <span className="event-day">{item.dayOfWeek}</span></div>
                      <div className="event-meta">
                        <span>🏫 {item.cls}</span>
                        <span>📅 {item.month}</span>
                        {item.termsDate && <span>📋 {item.termsDate}</span>}
                      </div>
                      {item.desc && <div className="event-desc">👨‍🏫 {item.desc}</div>}
                      {item.termsSession && <div className="event-session">{item.termsSession}</div>}
                    </div>
                  )) : (
                    <div className="no-events-message"><div className="no-events-icon">🎯</div><p>No events found for the selected period.</p><p className="sub-text">Check back later for upcoming events and activities.</p></div>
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