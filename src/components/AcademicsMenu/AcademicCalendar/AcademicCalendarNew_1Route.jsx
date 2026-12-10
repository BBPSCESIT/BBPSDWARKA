import React, { useState } from 'react';
import './AcademicCalendar.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import academicCalendar from '../../../assets/images/academicCalendar_banner.jpg';
import { FaRegCalendarAlt, FaAlignLeft } from "react-icons/fa";
import { MdOutlineHolidayVillage, MdOutlineEmojiEvents } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa6";
import { IoKeySharp } from "react-icons/io5";
import constants from '../../../services/constants.js';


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

const MONTHS = [
  {
    name: 'April 2026',
    sdg: 'SDG-13: Climate Action',
    startDay: 3,
    days: 30,

    events: {
      2: [
        {
          t: 'New Beginnings Bonanza (I-V) / Joyful Beginnings',
          c: 'green'
        }
      ],

      3: [
        {
          t: 'Good Friday – Working Day I–XII',
          c: 'red'
        }
      ],

      4: [
        {
          t: 'Working Classes I–XII',
          c: 'gray'
        }
      ],

      7: [
        {
          t: 'Adaptation Week (PP)',
          c: 'teal'
        },
        {
          t: 'World Health Day (I-V)',
          c: 'green'
        }
      ],

      13: [
        {
          t: 'Baisakhi Celebrations (PP/I-V)',
          c: 'orange'
        }
      ],

      14: [
        {
          t: 'Ambedkar Jayanti',
          c: 'red'
        }
      ],

      15: [
        {
          t: 'World Art Day (I-V)',
          c: 'purple'
        }
      ],

      17: [
        {
          t: 'Rang Do Duniya Saari – Art & Coding (PP)',
          c: 'purple'
        }
      ],

      18: [
        {
          t: 'Working Classes I–XII',
          c: 'gray'
        },
        {
          t: 'World Heritage Day (I-V)',
          c: 'teal'
        }
      ],

      21: [
        {
          t: 'Tiny Hands, Green Plans (PP)',
          c: 'green'
        }
      ],

      22: [
        {
          t: 'Earth Day (I-V, VI-X)',
          c: 'green'
        }
      ],

      23: [
        {
          t: 'Har Hath, Ek Kitab – Intl Book Day (PP)',
          c: 'blue'
        }
      ],

      28: [
        {
          t: 'Interschool Fest',
          c: 'orange'
        },
        {
          t: 'Celebrating Helping Hands – Labour Day (PP)',
          c: 'teal'
        }
      ],

      29: [
        {
          t: 'World Dance Day (I-V)',
          c: 'purple'
        }
      ],

      30: [
        {
          t: 'Sunny Squeeze – Lemonade Activity (PP)',
          c: 'orange'
        }
      ]
    },

    spans: [
      {
        label: 'LIT-VERSE – English/Hindi Week',
        from: 21,
        to: 25,
        c: '#8e44ad'
      }
    ],

    holidays: [14],

    vacation: [],

    exams: []
  },

  {
    name: 'May 2026',
    sdg: 'SDG-3: Good Health & Well-being',
    startDay: 5,
    days: 31,

    events: {
      1: [
        {
          t: 'Buddha Purnima',
          c: 'red'
        }
      ],

      2: [
        {
          t: 'PTM (I-VIII)',
          c: 'blue'
        }
      ],

      18: [
        {
          t: 'Summer Vacation – Balvatika to V',
          c: 'teal'
        }
      ],

      25: [
        {
          t: 'Summer Vacation – VI to XII',
          c: 'teal'
        }
      ]
    },

    spans: [
      {
        label: 'Artistic Expressions – Art Work',
        from: 4,
        to: 8,
        c: '#8e44ad'
      },

      {
        label: 'PT 1 (VI–X & XII)',
        from: 20,
        to: 22,
        c: '#c0392b'
      }
    ],

    holidays: [1, 27],

    vacation: [
      18,19,20,21,22,23,24,
      25,26,27,28,29,30,31
    ],

    exams: [20,21,22]
  },

  {
    name: 'June 2026',
    sdg: 'Summer Vacation',
    startDay: 1,
    days: 30,

    events: {
      21: [
        {
          t: 'World Yoga Day',
          c: 'green'
        }
      ],

      26: [
        {
          t: 'Muharram',
          c: 'red'
        }
      ]
    },

    spans: [
      {
        label: 'SUMMER VACATION',
        from: 1,
        to: 30,
        c: '#2980b9'
      }
    ],

    holidays: [26],

    vacation: [
      1,2,3,4,5,6,7,8,9,10,
      11,12,13,14,15,16,17,18,
      19,20,21,22,23,24,25,26,
      27,28,29,30
    ],

    exams: []
  },

  {
    name: "July 2026",
    sdg: "SDG-15: Life on Land",
    startDay: 3,
    days: 31,

    events: {
      1: [{ t: "School Reopens – Teaching Staff", c: "green" }],
      2: [{ t: "School Reopens – Back to School", c: "green" }],
      3: [{ t: "World Music Day (I-V)", c: "purple" }],
      4: [{ t: "Working Classes I–XII", c: "gray" }],
      8: [{ t: "Van Mahotsav", c: "green" }],
      18: [{ t: "AURORA – Celebration of Brilliance", c: "purple" }],
      23: [{ t: "Monsoon Fiesta", c: "pink" }]
    },

    spans: [
      {
        label: "LINGUISTA – Sanskrit/French Week",
        from: 6,
        to: 10,
        c: "#8e44ad"
      },
      {
        label: "PT 1 (III–V)",
        from: 13,
        to: 15,
        c: "#c0392b"
      }
    ],

    holidays: [],
    vacation: [],
    exams: [13,14,15]
  },

  {
    name: "August 2026",
    sdg: "SDG-2: Zero Hunger",
    startDay: 6,
    days: 31,

    events: {
      1: [{ t: "PTM + DHOOM", c: "blue" }],
      15: [{ t: "Independence Day", c: "red" }],
      21: [{ t: "Grand Masti Mela", c: "orange" }],
      28: [{ t: "Raksha Bandhan", c: "red" }]
    },

    spans: [
      {
        label: "TECHNOVA – AI Week",
        from: 3,
        to: 7,
        c: "#2c3e50"
      }
    ],

    holidays: [15,28],
    vacation: [],
    exams: [17,18,19,20,21]
  },

  {
    name: "September 2026",
    sdg: "SDG-2: Zero Hunger",
    startDay: 2,
    days: 30,

    events: {
      3: [{ t: "Teacher's Day", c: "orange" }],
      26: [{ t: "PTM", c: "blue" }]
    },

    spans: [
      {
        label: "Half Yearly Examination",
        from: 2,
        to: 11,
        c: "#c0392b"
      }
    ],

    holidays: [],
    vacation: [],
    exams: [2,3,4,5,6,7,8,9,10,11]
  },

  {
    name: "October 2026",
    sdg: "SDG-6: Clean Water",
    startDay: 4,
    days: 31,

    events: {
      2: [{ t: "Gandhi Jayanti", c: "red" }],
      20: [{ t: "Dussehra", c: "orange" }],
      31: [{ t: "Annual Play", c: "purple" }]
    },

    spans: [
      {
        label: "Sports Meet",
        from: 9,
        to: 11,
        c: "#27ae60"
      }
    ],

    holidays: [2,20],
    vacation: [],
    exams: []
  },

  {
    name: "November 2026",
    sdg: "SDG-6: Clean Water",
    startDay: 0,
    days: 30,

    events: {
      8: [{ t: "Happy Diwali", c: "red" }],
      14: [{ t: "Children's Day", c: "purple" }],
      24: [{ t: "Guru Nanak Jayanti", c: "red" }]
    },

    spans: [
      {
        label: "PT 2 (VI–IX, XI)",
        from: 17,
        to: 25,
        c: "#c0392b"
      }
    ],

    holidays: [8,24],
    vacation: [],
    exams: [17,18,19,20,21,22,23,24,25]
  },

  {
    name: "December 2026",
    sdg: "SDG-5: Reduce Inequalities",
    startDay: 2,
    days: 31,

    events: {
      13: [{ t: "Winter Carnival", c: "blue" }],
      25: [{ t: "Christmas Day", c: "red" }],
      31: [{ t: "Winter Break Begins", c: "blue" }]
    },

    spans: [
      {
        label: "SCI-SPHERE – Science Week",
        from: 7,
        to: 11,
        c: "#16a085"
      }
    ],

    holidays: [25],
    vacation: [31],
    exams: [16,17,18,19,20,21,22]
  },

  {
    name: "January 2027",
    sdg: "SDG-7: Clean Energy",
    startDay: 5,
    days: 31,

    events: {
      11: [{ t: "School Reopens", c: "green" }],
      26: [{ t: "Republic Day", c: "red" }]
    },

    spans: [
      {
        label: "Pre Board 2",
        from: 12,
        to: 16,
        c: "#c0392b"
      }
    ],

    holidays: [26],
    vacation: [],
    exams: [12,13,14,15,16]
  },

  {
    name: "February 2027",
    sdg: "SDG-14: Life Below Water",
    startDay: 1,
    days: 28,

    events: {
      11: [{ t: "Basant Panchami", c: "orange" }],
      22: [{ t: "National Science Day", c: "blue" }]
    },

    spans: [
      {
        label: "Annual Exam (III–V)",
        from: 15,
        to: 19,
        c: "#c0392b"
      }
    ],

    holidays: [],
    vacation: [],
    exams: [15,16,17,18,19]
  },

  {
    name: "March 2027",
    sdg: "SDG-14: Life Below Water",
    startDay: 1,
    days: 31,

    events: {
      6: [{ t: "Maha Shivratri", c: "red" }],
      10: [{ t: "Eid al-Fitr", c: "red" }],
      21: [{ t: "Holi", c: "orange" }],
      26: [{ t: "Good Friday", c: "red" }]
    },

    spans: [],

    holidays: [6,10,21,26],
    vacation: [],
    exams: []
  }
];

const AcademicCalendarNewRoute = () => {

  const [activeTab, setActiveTab] = useState("terms");
  const [activeMonth, setActiveMonth] = useState(0);

  const currentMonth = MONTHS[activeMonth];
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
          {currentMonth.events?.[d]?.map((ev, idx) => (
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
  const holidayData = [
    {
      date: "14",
      month: "APR '26",
      title: "Dr. Ambedkar Jayanti",
      type: "national",
      color: "red",
      icon: "🇮🇳 National"
    },

    {
      date: "1",
      month: "MAY '26",
      title: "Buddha Purnima",
      type: "religious",
      color: "purple",
      icon: "🙏 Religious"
    },

    {
      date: "27",
      month: "MAY '26",
      title: "Id-Ul-Zuha (Eid al-Adha)",
      type: "religious",
      color: "green",
      icon: "🙏 Religious"
    },

    {
      date: "26",
      month: "JUN '26",
      title: "Muharram",
      type: "religious",
      color: "green",
      icon: "🙏 Religious"
    },

    {
      date: "15",
      month: "AUG '26",
      title: "Independence Day",
      type: "national",
      color: "red",
      icon: "🇮🇳 National"
    },

    {
      date: "28",
      month: "AUG '26",
      title: "Raksha Bandhan",
      type: "religious",
      color: "orange",
      icon: "🙏 Religious"
    },

    {
      date: "20",
      month: "OCT '26",
      title: "Dussehra",
      type: "religious",
      color: "orange",
      icon: "🙏 Religious"
    },

    {
      date: "8",
      month: "NOV '26",
      title: "Diwali",
      type: "religious",
      color: "orange",
      icon: "🙏 Religious"
    },

    {
      date: "25",
      month: "DEC '26",
      title: "Christmas Day",
      type: "religious",
      color: "red",
      icon: "🙏 Religious"
    },

    {
      date: "26",
      month: "JAN '27",
      title: "Republic Day",
      type: "national",
      color: "red",
      icon: "🇮🇳 National"
    },

    {
      date: "18",
      month: "MAY '26",
      title: "Summer Vacation Begins",
      type: "break",
      color: "blue",
      icon: "🏖️ School Break"
    }
  ];
  const eventData = [

    {
      type: "ptm",
      color: "blue",
      tag: "PTM",
      title: "PTM – Classes I–VIII + Onboarding OASIS",
      date: "2 May 2026 (Sat)",
      cls: "I–VIII",
      desc: "Meeting Dept & Team"
    },

    {
      type: "inter",
      color: "green",
      tag: "Inter-School",
      title: "Inter School MUN",
      date: "14 May 2026 (Sat)",
      cls: "VI–XII",
      desc: "HM Anita Gupta, Pooja Goyal"
    },

    {
      type: "ptm",
      color: "blue",
      tag: "PTM",
      title: "PTM, DHOOM – Working Day",
      date: "1 Aug 2026 (Sat)",
      cls: "I–XII",
      desc: "School Coordinators"
    },

    {
      type: "inter",
      color: "green",
      tag: "Inter-School",
      title: "Annual Sports Meet (Tentative)",
      date: "19–21 Jan 2027",
      cls: "I–XII",
      desc: "Sports Department"
    },

    {
      type: "week",
      color: "purple",
      tag: "Week",
      title: "LINGUISTA – Sanskrit/French Week",
      date: "6–10 Jul 2026",
      cls: "All",
      desc: "HM Aleksandra N. Alexander"
    },

    {
      type: "week",
      color: "red",
      tag: "Week",
      title: "TECHNOVA – AI Week",
      date: "3–7 Aug 2026",
      cls: "All",
      desc: "AI Dept / ATL"
    },

    {
      type: "pp",
      color: "orange",
      tag: "PP",
      title: "Van Mahotsav / Go Green Giggle Day",
      date: "8 Jul 2026",
      cls: "PP",
      desc: "HM Archita Chali"
    },

    {
      type: "week",
      color: "purple",
      tag: "Week",
      title: "SCI-SPHERE – Science Week",
      date: "7–11 Dec 2026",
      cls: "All",
      desc: "HM Arul Raj"
    },

    {
      type: "pp",
      color: "green",
      tag: "PP",
      title: "New Beginnings Bonanza",
      date: "2 Apr 2026",
      cls: "PP",
      desc: "HM Preeti"
    },

    {
      type: "pp",
      color: "orange",
      tag: "PP",
      title: "Baisakhi Celebrations",
      date: "13 Apr 2026",
      cls: "PP",
      desc: "Punjabi Folk Activity"
    }

  ];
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
                  <div className="exam-term-title">
                    TERM I – APRIL TO SEPTEMBER 2026
                  </div>

                  <div className="exam-timeline-inner">

                    {/* 1 */}

                    <div className="exam-item blue">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 1 ( PT 1 ) – Classes VI to X & XII
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 14 July 2026
                          </span>

                          <span>
                            🏫 VI–X & XII
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 2 */}

                    <div className="exam-item blue">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 1 ( PT 1 ) – Classes III to V
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 13–15 July 2026
                          </span>

                          <span>
                            🏫 III–V
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 3 */}

                    <div className="exam-item blue">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 1 ( PT 1 ) – Class XI
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 21–28 July 2026
                          </span>

                          <span>
                            🏫 XI
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 4 */}

                    <div className="exam-item orange">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 2 ( PT 2 ) – Class X
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 17–21 August 2026
                          </span>

                          <span>
                            🏫 X
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 5 */}

                    <div className="exam-item red">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Common Half Yearly Examination
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 2–11 September 2026
                          </span>

                          <span>
                            🏫 All Classes
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* =========================
                      TERM 2
                  ========================= */}

                  <div className="exam-term-title">
                    TERM II – OCTOBER 2026 TO MARCH 2027
                  </div>

                  <div className="exam-timeline-inner">

                    {/* 6 */}

                    <div className="exam-item purple">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 2 ( PT 2 ) – Classes VI–IX & XI
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 17–25 November 2026
                          </span>

                          <span>
                            🏫 VI–IX & XI
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 7 */}

                    <div className="exam-item red">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Common Pre-Board Examination
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 17 Nov – 20 Nov 2026
                          </span>

                          <span>
                            🏫 Senior Classes
                          </span>

                          <span>
                            📘 Board Pattern
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 8 */}

                    <div className="exam-item purple">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Periodic Test 2 / PT 3 – Classes III–V & X
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 14–22 December 2026
                          </span>

                          <span>
                            🏫 III–V & X
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 9 */}

                    <div className="exam-item red">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Pre-Board 2 ( PB 2 ) – Class X ( Tentative )
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 12–23 January 2027
                          </span>

                          <span>
                            🏫 X
                          </span>

                          <span>
                            📘 Board Pattern Papers
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 10 */}

                    <div className="exam-item green">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Annual Examination – Classes III to V
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 15–19 February 2027
                          </span>

                          <span>
                            🏫 III–V
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 11 */}

                    <div className="exam-item green">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Common Annual Examination – Classes IX & XI
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 15–19 February 2027
                          </span>

                          <span>
                            🏫 IX & XI
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* 12 */}

                    <div className="exam-item green">

                      <div className="exam-dot"></div>

                      <div className="exam-card">

                        <h3>
                          Common Annual Examination – Classes VI–VIII ( Tentative )
                        </h3>

                        <div className="exam-meta">

                          <span>
                            <FaRegCalendarAlt /> 22–26 February 2027
                          </span>

                          <span>
                            🏫 VI–VIII
                          </span>

                          <span>
                            📚 All Subjects
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>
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