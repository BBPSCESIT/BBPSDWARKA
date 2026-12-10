import React, { useState, useEffect } from 'react';
import './AcademicCalendar.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import academicCalendar from '../../../assets/images/academicCalendar_banner.jpg';
import { FaRegCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoKeySharp } from "react-icons/io5";
import parse from 'html-react-parser';
import { getAllData } from '../../../services/routes.services.js';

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
const [apiData, setApiData] = useState([]);
const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("terms");
  const [activeMonth, setActiveMonth] = useState(0);
const MONTHS = React.useMemo(() => {
  const monthMap = {};

  apiData.forEach((item) => {
    if (!item.field_event_date) return;

    const datePart = item.field_event_date.split("T")[0];
    const [year, month, day] = datePart.split("-").map(Number);

    const monthName = new Date(
      year,
      month - 1
    ).toLocaleString("default", {
      month: "long",
    });

    const key = `${monthName} ${year}`;

    if (!monthMap[key]) {
      const firstDay = new Date(
        year,
        month - 1,
        1
      ).getDay();

      const daysInMonth = new Date(
        year,
        month,
        0
      ).getDate();

      monthMap[key] = {
        name: key,
        sdg: "",
        startDay: firstDay,
        days: daysInMonth,
        events: {},
        spans: [],
        holidays: [],
        vacation: [],
        exams: []
      };
    }

    if (!monthMap[key].events[day]) {
      monthMap[key].events[day] = [];
    }

    monthMap[key].events[day].push({
      t: item.title,
      c:
        item.field_event_color?.toLowerCase() ||
        "green"
    });

    if (
      item.field_event_type?.toLowerCase() ===
      "holiday"
    ) {
      monthMap[key].holidays.push(day);
    }

    if (
      item.field_event_type?.toLowerCase() ===
      "examination"
    ) {
      monthMap[key].exams.push(day);
    }
  });

  // return Object.values(monthMap);
  return Object.values(monthMap).sort((a, b) => {
  const [monthA, yearA] = a.name.split(" ");
  const [monthB, yearB] = b.name.split(" ");

  return (
    new Date(`${monthA} 1, ${yearA}`) -
    new Date(`${monthB} 1, ${yearB}`)
  );
});
}, [apiData]);
//  const currentMonth =  MONTHS?.[activeMonth] || null;
const currentMonth = MONTHS.length > 0 ? MONTHS[activeMonth] : null;
  const [activeHolidayFilter, setActiveHolidayFilter] =  useState("all");
  const [activeEventFilter, setActiveEventFilter] = useState("all");

  const renderCalendar = () => {

    const cells = [];

    for (let i = 0; i < currentMonth.startDay; i++) {

      cells.push(
        <div
          key={`empty-${i}`}
          className="cal-cell empty"
        ></div>
      );
    }

    for (let d = 1; d <= currentMonth.days; d++) {

      const dayOfWeek =
        (currentMonth.startDay + d - 1) % 7;

      let cls = 'cal-cell';

      if (dayOfWeek === 0)
        cls += ' sunday';

      if (currentMonth.holidays.includes(d))
        cls += ' holiday';

      else if (currentMonth.vacation.includes(d))
        cls += ' vacation';

      else if (currentMonth.exams.includes(d))
        cls += ' exam';

      cells.push(
        <div key={d} className={cls}>

          <div className="day-num">
            {d}
          </div>

          {/* Span Bars */}
          {currentMonth.spans?.map((sp, idx) => {

            if (d === sp.from) {

              return (
                <div
                  key={idx}
                  className="span-bar"
                  style={{
                    background: sp.c
                  }}
                >
                  {sp.label}
                </div>
              );
            }

            return null;
          })}

          {/* Events */}
        {dynamicEvents?.[d]?.map((ev, idx) => (  
            <div
              key={idx}
              className={`ev-item ${ev.c}`}
            >
              {ev.t}
            </div>
          ))}

        </div>
      );
    }

    return cells;
  };
  // const holidayData = [
  //   {
  //     date: "14",
  //     month: "APR '26",
  //     title: "Dr. Ambedkar Jayanti",
  //     type: "national",
  //     color: "red",
  //     icon: "🇮🇳 National"
  //   },

  //   {
  //     date: "1",
  //     month: "MAY '26",
  //     title: "Buddha Purnima",
  //     type: "religious",
  //     color: "purple",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "27",
  //     month: "MAY '26",
  //     title: "Id-Ul-Zuha (Eid al-Adha)",
  //     type: "religious",
  //     color: "green",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "26",
  //     month: "JUN '26",
  //     title: "Muharram",
  //     type: "religious",
  //     color: "green",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "15",
  //     month: "AUG '26",
  //     title: "Independence Day",
  //     type: "national",
  //     color: "red",
  //     icon: "🇮🇳 National"
  //   },

  //   {
  //     date: "28",
  //     month: "AUG '26",
  //     title: "Raksha Bandhan",
  //     type: "religious",
  //     color: "orange",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "20",
  //     month: "OCT '26",
  //     title: "Dussehra",
  //     type: "religious",
  //     color: "orange",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "8",
  //     month: "NOV '26",
  //     title: "Diwali",
  //     type: "religious",
  //     color: "orange",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "25",
  //     month: "DEC '26",
  //     title: "Christmas Day",
  //     type: "religious",
  //     color: "red",
  //     icon: "🙏 Religious"
  //   },

  //   {
  //     date: "26",
  //     month: "JAN '27",
  //     title: "Republic Day",
  //     type: "national",
  //     color: "red",
  //     icon: "🇮🇳 National"
  //   },

  //   {
  //     date: "18",
  //     month: "MAY '26",
  //     title: "Summer Vacation Begins",
  //     type: "break",
  //     color: "blue",
  //     icon: "🏖️ School Break"
  //   }
  // ];
  const holidayData = apiData
  .filter(
    (item) =>
      item.field_event_type?.toLowerCase() ===
      "holiday"
  )
  .map((item) => {
    const dateObj = new Date(item.field_event_date);

    return {
      date: dateObj.getDate(),
      month: dateObj
        .toLocaleString("default", {
          month: "short",
        })
        .toUpperCase(),
      title:
        item.field_description_calendar?.replace(
          /<[^>]*>/g,
          ""
        ) || item.title,
      type: "holiday",
      color:
        item.field_event_color?.toLowerCase() ||
        "red",
      icon: "🎉 Holiday",
    };
  });
 const eventData = apiData
  .filter(
    (item) =>
      item.field_event_type?.toLowerCase() ===
      "event"
  )
  .map((item) => ({
    type: "event",
    color:
      item.field_event_color?.toLowerCase() ||
      "green",
    tag: item.field_event_type,
    title: item.title,
    date: new Date(
      item.field_event_date
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    cls: "",
    desc:
      item.field_description_calendar?.replace(
        /<[^>]*>/g,
        ""
      ) || "",
  }));
  useEffect(() => {
  fetchCalendarData();
}, []);

const fetchCalendarData = async () => {
  
  try {
    const response = await getAllData("academic-calendar-event");
       setApiData(
      Array.isArray(response.data)
        ? response.data
        : []
    );
  } catch (error) {
    console.error("Calendar API Error:", error);
  } finally {
    setLoading(false);
  }
};
// const getCurrentMonthEvents = () => {
//   const events = {};

//   apiData.forEach((item) => {
//     if (!item.field_event_date) return;

//     const dateParts = item.field_event_date.split("T")[0].split("-");
//     const eventMonth = parseInt(dateParts[1], 10);
//     const eventDay = parseInt(dateParts[2], 10);

//     const currentMonthNumber = activeMonth + 4;

//     if (eventMonth === currentMonthNumber) {
//       if (!events[eventDay]) {
//         events[eventDay] = [];
//       }

//       events[eventDay].push({
//         t:
//           item.field_description_calendar?.replace(
//             /<[^>]*>/g,
//             ""
//           ) || item.title,
//         c:
//           item.field_event_color?.toLowerCase() ||
//           "gray",
//         type: item.field_event_type,
//       });
//     }
//   });

//   return events;
// };
const getCurrentMonthEvents = () => {
  if (!currentMonth) return {};

  const events = {};

  const currentMonthName =
    currentMonth.name.split(" ")[0];

  apiData.forEach((item) => {
    if (!item.field_event_date) return;

    const datePart =
      item.field_event_date.split("T")[0];

    const [year, month, day] =
      datePart.split("-").map(Number);

    const eventMonthName = new Date(
      year,
      month - 1,
      1
    ).toLocaleString("default", {
      month: "long",
    });

    if (eventMonthName !== currentMonthName)
      return;

    if (!events[day]) {
      events[day] = [];
    }

    events[day].push({
      t:
        item.field_description_calendar?.replace(
          /<[^>]*>/g,
          ""
        ) || item.title,

      c:
        item.field_event_color?.toLowerCase() ||
        "gray",

      type: item.field_event_type,
    });
  });

  return events;
};
const examinationData = apiData
  .filter(
    (item) =>
      item.field_event_type?.toLowerCase() === "examination"
  )
  .map((item) => ({
    title: item.title,
    date: new Date(
      item.field_event_date
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    desc:
      item.field_description_calendar?.replace(
        /<[^>]*>/g,
        ""
      ) || "",
    color:
      item.field_event_color?.toLowerCase() ||
      "green",
  }));
const dynamicEvents = getCurrentMonthEvents();
  return (
    <>
      <div className="academicCalendarPage">

        {/* <InnerPageBanner
          pageBannerImg={academicCalendar}
          pageTitle='Academic Calendar'
        /> */}

        <div className="academic-calendar">

          {/* HERO */}
          <div className="hero">

            <div className="school-badge">
              <span className="badge-dot"></span>
              Academic Year 2026–27 | Bal Bharati Public School, Dwarka
            </div>

            <h2>
              Academic <span>Calendar</span>
            </h2>

            <p>
              Complete month-wise schedule of events,
              holidays, PTMs, examinations, and
              special activities.
            </p>

            <div className="hero-stats">

              <div className="stat">
                <div className="stat-num">12</div>
                <div className="stat-lbl">Months</div>
              </div>

              <div className="stat">
                <div className="stat-num">30+</div>
                <div className="stat-lbl">Holidays</div>
              </div>

              <div className="stat">
                <div className="stat-num">8+</div>
                <div className="stat-lbl">Exams</div>
              </div>

              <div className="stat">
                <div className="stat-num">60+</div>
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

                  {/* HEAD */}

                  <div className="sec-head holiday-head">

                    <div className="sec-icon">
                      <FaAlignLeft />
                    </div>

                    <div>

                      <h2>
                        Terms Overview
                      </h2>

                      <p>
                        Academic year divided into two structured terms
                      </p>

                    </div>

                  </div>

                  {/* GRID */}

                  <div className="term-grid">

                    {/* TERM 1 */}

                    <div className="term-card blue">

                      <div className="term-top-shape"></div>

                      <div className="term-header">

                        <span className="term-small">
                          FIRST TERM
                        </span>

                        <h3>
                          Term I
                        </h3>

                        <p>
                          📅 April 2025 – September 2025
                        </p>

                      </div>

                      <div className="term-body">

                        <div className="term-row">

                          <span>
                            🏫 School Opens
                          </span>

                          <strong>
                            1 Apr 2025
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📝 Periodic Test I
                          </span>

                          <strong>
                            June 2025
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📝 Mid-Term Exam
                          </span>

                          <strong>
                            Aug–Sep 2025
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            🌙 Summer Break
                          </span>

                          <strong className="term-pill yellow">
                            May–Jun (partial)
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📊 Working Days
                          </span>

                          <strong className="term-pill green">
                            ~120 Days
                          </strong>

                        </div>

                      </div>

                    </div>

                    {/* TERM 2 */}

                    <div className="term-card green">

                      <div className="term-top-shape"></div>

                      <div className="term-header">

                        <span className="term-small">
                          SECOND TERM
                        </span>

                        <h3>
                          Term II
                        </h3>

                        <p>
                          📅 October 2025 – March 2026
                        </p>

                      </div>

                      <div className="term-body">

                        <div className="term-row">

                          <span>
                            🏫 Term Begins
                          </span>

                          <strong>
                            1 Oct 2025
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📝 Periodic Test II
                          </span>

                          <strong>
                            Nov 2025
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📝 Annual Exam
                          </span>

                          <strong>
                            Feb–Mar 2026
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            ❄️ Winter Break
                          </span>

                          <strong className="term-pill blue">
                            Dec–Jan
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📊 Working Days
                          </span>

                          <strong className="term-pill green">
                            ~125 Days
                          </strong>

                        </div>

                      </div>

                    </div>

                    {/* SUMMARY */}

                    <div className="term-card orange">

                      <div className="term-arrow">
                        ❯
                      </div>

                      <div className="term-header">

                        <span className="term-small">
                          FULL YEAR SUMMARY
                        </span>

                        <h3>
                          2025–26
                        </h3>

                        <p>
                          📅 April 2025 – March 2026
                        </p>

                      </div>

                      <div className="term-body">

                        <div className="term-row">

                          <span>
                            📅 Total Working Days
                          </span>

                          <strong className="term-pill green">
                            245 Days
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            🎉 Total Holidays
                          </span>

                          <strong>
                            25+ Days
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            📝 Examinations
                          </span>

                          <strong>
                            6 Assessments
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            🏆 Sports Events
                          </span>

                          <strong>
                            5+ Events
                          </strong>

                        </div>

                        <div className="term-row">

                          <span>
                            🎭 Cultural Events
                          </span>

                          <strong>
                            10+ Events
                          </strong>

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

                      <h2>
                        {currentMonth.name}
                      </h2>

                      <p>
                        {currentMonth.sdg}
                      </p>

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

                    <span className="mname">
                      {currentMonth.name}
                    </span>

                    <span className="sdg-tag">
                      {currentMonth.sdg}
                    </span>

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
                    <MdOutlineHolidayVillage/>
                  </div>

                  <div>

                    <h2>
                      Holidays & Breaks
                    </h2>

                    <p>
                      Gazetted holidays, religious observances &
                      school vacations
                    </p>

                  </div>

                </div>

                {/* FILTERS */}

               <div className="holiday-filter">

                <button
                  className={`holiday-filter-btn ${
                    activeHolidayFilter === "all"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveHolidayFilter("all")
                  }
                >
                  All
                </button>

                <button
                  className={`holiday-filter-btn ${
                    activeHolidayFilter === "national"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveHolidayFilter("national")
                  }
                >
                  🇮🇳 National
                </button>

                <button
                  className={`holiday-filter-btn ${
                    activeHolidayFilter === "religious"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveHolidayFilter("religious")
                  }
                >
                  🙏 Religious
                </button>

                <button
                  className={`holiday-filter-btn ${
                    activeHolidayFilter === "break"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveHolidayFilter("break")
                  }
                >
                  🏖️ School Breaks
                </button>

              </div>

                {/* HOLIDAY GRID */}

              <div className="holiday-grid">

                {holidayData
                  .filter((item) => {

                    if (
                      activeHolidayFilter === "all"
                    ) {
                      return true;
                    }

                    return (
                      item.type === activeHolidayFilter
                    );
                  })

                  .map((item, index) => (

                    <div
                      key={index}
                      className={`holiday-card ${item.color}`}
                    >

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

                {/* HEAD */}

                <div className="sec-head holiday-head">

                  <div className="sec-icon">
                    <FaRegNewspaper/>
                  </div>

                  <div>

                    <h2>
                      Examination Schedule
                    </h2>

                    <p>
                      Assessment calendar for 2026–27
                    </p>

                  </div>

                </div>

                {/* =========================
                    TERM 1
                ========================= */}
               <div className="exam-timeline">

  {examinationData.length > 0 ? (

    examinationData.map((exam, index) => (

      <div
        key={index}
        className={`exam-item ${exam.color}`}
      >
        <div className="exam-dot"></div>

        <div className="exam-card">

          <h3>{parse(exam.title)}</h3>

          <div className="exam-meta">
            <span>
              <FaRegCalendarAlt />
              {" "}
              {exam.date}
            </span>
          </div>

          <p>{parse(exam.desc)}</p>

        </div>
      </div>

    ))

  ) : (

    <div className="text-center">
      No examination records found
    </div>

  )}

</div>

              </div>

            )}

            {/* EVENTS & PTMS TAB */}

            {activeTab === "events" && (

              <div className="container">

                {/* HEAD */}

                <div className="sec-head holiday-head">

                  <div className="sec-icon">
                    <MdOutlineEmojiEvents/>
                  </div>

                  <div>

                    <h2>
                      Events & PTMs
                    </h2>

                    <p>
                      Special weeks, inter-school events,
                      PTMs and celebrations
                    </p>

                  </div>

                </div>

                {/* FILTERS */}

                <div className="holiday-filter">

                  <button
                    className={`holiday-filter-btn ${
                      activeEventFilter === "all"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveEventFilter("all")
                    }
                  >
                    All
                  </button>

                  <button
                    className={`holiday-filter-btn ${
                      activeEventFilter === "ptm"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveEventFilter("ptm")
                    }
                  >
                    🧑‍🏫 PTMs
                  </button>

                  <button
                    className={`holiday-filter-btn ${
                      activeEventFilter === "inter"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveEventFilter("inter")
                    }
                  >
                    🏆 Inter-School
                  </button>

                  <button
                    className={`holiday-filter-btn ${
                      activeEventFilter === "week"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveEventFilter("week")
                    }
                  >
                    🚶 Special Weeks
                  </button>

                  <button
                    className={`holiday-filter-btn ${
                      activeEventFilter === "pp"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveEventFilter("pp")
                    }
                  >
                    🎨 PP Activities
                  </button>

                </div>

                {/* GRID */}
                <div className="event-grid">

                  {eventData
                    .filter((item) => {

                      if (activeEventFilter === "all") {
                        return true;
                      }

                      return (
                        item.type === activeEventFilter
                      );
                    })

                    .map((item, index) => (

                      <div
                        key={index}
                        className={`event-card ${item.color}`}
                      >

                        <div className="event-tag">
                          {item.tag}
                        </div>

                        <h3>
                          {item.title}
                        </h3>

                        <div className="event-date">
                          <FaRegCalendarAlt /> {item.date}
                        </div>

                        <div className="event-meta">
                          🏫 {item.cls}
                        </div>

                        <div className="event-desc">
                          👨‍🏫 {item.desc}
                        </div>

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