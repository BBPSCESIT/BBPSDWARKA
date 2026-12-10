// AcademicCalendarNewRoute.jsx
import React, { useState, useEffect } from 'react';
import './AcademicCalendar.css';
import { FaAlignLeft, FaRegCalendarAlt } from 'react-icons/fa';
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from 'react-icons/md';
import { FaRegNewspaper } from 'react-icons/fa6';
import axios from 'axios';

import Hero from './components/Hero';
import Tabs from './components/Tabs';
import TermsOverview from './components/TermsOverview';
import MonthCalendar from './components/MonthCalendar';
import HolidaysList from './components/HolidaysList';
import ExaminationsList from './components/ExaminationsList';
import EventsList from './components/EventsList';

// Tab definition
const tabs = [
  { id: 'terms', label: <><FaAlignLeft /><span>Terms Overview</span></> },
  { id: 'calendar', label: <><FaRegCalendarAlt /><span>Month Calendar</span></> },
  { id: 'holidays', label: <><MdOutlineHolidayVillage /><span>Holidays</span></> },
  { id: 'exams', label: <><FaRegNewspaper /><span>Examinations</span></> },
  { id: 'events', label: <><MdOutlineEmojiEvents /><span>Events & PTMs</span></> },
];

const getCurrentAcademicMonth = () => {
  const currentMonth = new Date().getMonth();
  if (currentMonth >= 3) return currentMonth - 3;
  return currentMonth + 9;
};

const SCHOOL_LIST = [
  { SchoolId: '0', SchoolName: 'Child Education Society' },
  { SchoolId: '1', SchoolName: 'BBPS_Noida' },
  { SchoolId: '2', SchoolName: 'BBPS_Pitampura' },
  { SchoolId: '3', SchoolName: 'BBPS_Dwarka' },
  { SchoolId: '4', SchoolName: 'BBPS_Rohini' },
  { SchoolId: '5', SchoolName: 'BBPS_Gangaram' },
  { SchoolId: '6', SchoolName: 'BBPS_BrijVihar' },
  { SchoolId: '7', SchoolName: 'BBPS_Manesar' },
  { SchoolId: '8', SchoolName: 'BBPS_Ludhiana(Unit-2)' },
  { SchoolId: '9', SchoolName: 'BBPS_Navi Mumbai' },
  { SchoolId: '10', SchoolName: 'BBPS_Neelbad' },
  { SchoolId: '11', SchoolName: 'BBPS_Solan' },
  { SchoolId: '13', SchoolName: 'BBPS_Jharli' },
  { SchoolId: '14', SchoolName: 'BBPS_Jhanor' },
  { SchoolId: '15', SchoolName: 'BBPS_Nishatpura' },
  { SchoolId: '16', SchoolName: 'BBPS_Ratnagiri' },
  { SchoolId: '17', SchoolName: 'BBPS_Simhadri' },
  { SchoolId: '18', SchoolName: 'BBPS_Sipat' },
  { SchoolId: '19', SchoolName: 'BBPS_Gadarwara' },
  { SchoolId: '20', SchoolName: 'BBPS_Khargone' },
  { SchoolId: '21', SchoolName: 'BBPS_Kudgi' },
  { SchoolId: '22', SchoolName: 'BBPS_Nabinagar' },
  { SchoolId: '23', SchoolName: 'BBPS_Darlipali' },
  { SchoolId: '24', SchoolName: 'BBPS_Khandwa' },
  { SchoolId: '25', SchoolName: 'Sunshine World' },
  { SchoolId: '26', SchoolName: 'BBPS_BRBCL' },
  { SchoolId: '88', SchoolName: 'BBPS_Ludhiana(Unit-1)' },
];

const AcademicCalendarNewRoute = () => {
  const [activeTab, setActiveTab] = useState('terms');
  const [activeMonth, setActiveMonth] = useState(getCurrentAcademicMonth());
  const [calendarData, setCalendarData] = useState({
    Holidays: [],
    Examinations: [],
    'Events & PTMS': [],
    MonthCalander: [],
    TermOverview: [],
  });
  const currentYear = new Date().getFullYear();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState('9'); // default
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  const YEAR_LIST = Array.from({ length: 5 }, (_, index) => currentYear - index);

  // 1. Parse URL – find BBPS and extract the 3‑letter code
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    console.log(`🌐 Current URL path: ${path}`);

    const bbpsIndex = path.indexOf('bbps');
    let matchedSchool = null;

    if (bbpsIndex !== -1) {
      let afterBBPS = path.substring(bbpsIndex + 4); // after 'bbps'
      afterBBPS = afterBBPS.replace(/^[^a-z]+/, ''); // remove leading '-' or '_'
      const code = afterBBPS.substring(0, 3);
      console.log(`🔎 Extracted 3‑letter code after BBPS: "${code}"`);

      if (code && /^[a-z]{3}$/.test(code)) {
        matchedSchool = SCHOOL_LIST.find(school =>
          school.SchoolName.toLowerCase().includes(code)
        );
      }
    }

    if (matchedSchool) {
      setSelectedSchool(matchedSchool.SchoolId);
      console.log(`✅ Detected school: ${matchedSchool.SchoolName} (ID: ${matchedSchool.SchoolId})`);
    } else {
      console.warn(`❌ No school found, using default.`);
    }

    setFetchTrigger(1);
  }, []);

  // 2. Fetch data whenever fetchTrigger changes
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const app_id = import.meta.env.VITE_BBPS_APP_ID;

      const response = await axios.post(
        'https://api1.balbharati.org/common/getschoolcalendaroverview',
        {
          schoolid: "3",   // uses the unique ID
          sessionyear: String(selectedYear),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            appid: app_id,
          },
        }
      );

      const data = response.data;

      if (data?.status !== 'success') {
        throw new Error('Academic calendar API returned an error');
      }

      setCalendarData({
        Holidays: data.Holidays || [],
        Examinations: data.Examinations || [],
        'Events & PTMS': data['Events & PTMS'] || [],
        MonthCalander: data.MonthCalander || [],
        TermOverview: data.TermOverview || [],
      });
    } catch (err) {
      console.error('Academic Calendar API Error:', err.response?.data || err.message);
      setError('Failed to load academic calendar. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fetchTrigger > 0) {
      fetchData();
    }
  }, [fetchTrigger]);

  const handleApply = () => {
    setFetchTrigger(prev => prev + 1);
    setActiveMonth(0);
  };

  if (loading) {
    return (
      <div className="academic-calendar loading">
        <div className="spinner">Loading academic calendar...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="academic-calendar error">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="academicCalendarPage">
      <div className="academic-calendar">
      

        <Hero
          stats={{
            totalHolidays: calendarData.Holidays.length,
            totalExams: calendarData.Examinations.length,
            totalEvents: calendarData['Events & PTMS'].length,
          }}
          title="Academic Calendar"
          subtitle={`School Year ${selectedYear}-${selectedYear + 1}`}
          metaTitle="Academic Calendar"
          metaDescription="School holidays, exams, events, and term overview"
          pdffile={null}
        />

        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="section-calendar">
          {activeTab === 'terms' && (
            <TermsOverview maindata={calendarData.TermOverview} />
          )}

          {activeTab === 'calendar' && (
            <MonthCalendar
              maindatacalender={calendarData.MonthCalander}
              activeMonth={activeMonth}
              onMonthChange={setActiveMonth}
              academicYear={selectedYear}
            />
          )}

          {activeTab === 'holidays' && (
            <HolidaysList mainholidaydata={calendarData.Holidays} />
          )}

          {activeTab === 'exams' && (
            <ExaminationsList mainexamdata={calendarData.Examinations} />
          )}

          {activeTab === 'events' && (
            <EventsList maineventdata={calendarData['Events & PTMS']} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicCalendarNewRoute;