// components/TermsOverview.jsx
import React, { useMemo } from 'react';
import { FaAlignLeft } from 'react-icons/fa';

const TermsOverview = ({ maindata }) => {
  // Extract term and academic year data from the API response
  const data = useMemo(() => {
    if (!maindata || !maindata.length) {
      return { term1: {}, term2: {}, academicYear: {} };
    }
    const termOverview = maindata[0];
    return {
      term1: termOverview.Term1 || {},
      term2: termOverview.Term2 || {},
      academicYear: termOverview.AcademicYear || {},
    };
  }, [maindata]);

  const { term1, term2, academicYear } = data;

  // Helper to format date string for display
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr; // return as-is if already formatted
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Build rows for each term from the available fields
  // We'll create an array of { title, termsDate } for each term
  const buildTermRows = (term) => {
    const rows = [];

    if (term.Name) rows.push({ title: 'Term', termsDate: term.Name });
    if (term.Duration) rows.push({ title: 'Duration', termsDate: term.Duration });
    if (term.Start && term.End) {
      rows.push({
        title: 'Dates',
        termsDate: `${formatDate(term.Start)} – ${formatDate(term.End)}`,
      });
    } else if (term.Start) {
      rows.push({ title: 'Start', termsDate: formatDate(term.Start) });
    } else if (term.End) {
      rows.push({ title: 'End', termsDate: formatDate(term.End) });
    }

    // Term1 specific fields
    if (term.SchoolOpens) rows.push({ title: 'School Opens', termsDate: term.SchoolOpens });
    if (term.PeriodicTest) rows.push({ title: 'Periodic Test', termsDate: term.PeriodicTest });
    if (term.MidTermExam) rows.push({ title: 'Mid‑Term Exam', termsDate: term.MidTermExam });
    if (term.MidTermStart && term.MidTermEnd) {
      rows.push({
        title: 'Mid‑Term Dates',
        termsDate: `${formatDate(term.MidTermStart)} – ${formatDate(term.MidTermEnd)}`,
      });
    }
    if (term.PTStart && term.PTEnd) {
      rows.push({
        title: 'Periodic Test Dates',
        termsDate: `${formatDate(term.PTStart)} – ${formatDate(term.PTEnd)}`,
      });
    }

    // Term2 specific fields
    if (term.TermBegins) rows.push({ title: 'Term Begins', termsDate: term.TermBegins });
    if (term.TermBeginsDate) {
      rows.push({ title: 'Term Begins Date', termsDate: formatDate(term.TermBeginsDate) });
    }

    // If no rows, add a placeholder
    if (rows.length === 0) {
      rows.push({ title: 'No details available', termsDate: '' });
    }

    return rows;
  };

  const term1Rows = useMemo(() => buildTermRows(term1), [term1]);
  const term2Rows = useMemo(() => buildTermRows(term2), [term2]);

  // Summary values from AcademicYear
  const fullYearTotal = academicYear.TotalYear || '—';
  const totalWorkingDays = academicYear.WorkingDays || '—';
  const totalHolidays = academicYear.Holidays || '—';
  const totalExams = academicYear.Examinations || '—';
  const totalEvents = academicYear.Events || '—';
  const fullAcademicSession = academicYear.Duration || '';

  return (
    <div className="container">
      <div className="sec-head holiday-head">
        <div className="sec-icon"><FaAlignLeft /></div>
        <div>
          <h2>Terms Overview</h2>
          <p>Academic year divided into two structured terms with key milestones</p>
        </div>
      </div>
      <div className="term-grid">
        {/* Term 1 */}
        <div className="term-card blue">
          <div className="term-top-shape"></div>
          <div className="term-header">
            <span className="term-small">FIRST TERM</span>
            <h3>Term I</h3>
            <p>📅 {term1.Duration || ''}</p>
          </div>
          <div className="term-body">
            {term1Rows.map((row, index) => (
              <div key={index} className="term-row">
                <span>{row.title}</span>
                <strong>{row.termsDate}</strong>
              </div>
            ))}
            <div className="term-row">
              <span>📅 Total Days</span>
              <strong className="term-pill blue">{term1.TotalDays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>🎉 Holidays (weekdays)</span>
              <strong className="term-pill yellow">{term1.Holidays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>📊 Working Days</span>
              <strong className="term-pill green">{term1.WorkingDays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>📝 Assessments</span>
              <strong className="term-pill yellow">{term1.Assessments || '—'} Tests</strong>
            </div>
          </div>
        </div>

        {/* Term 2 */}
        <div className="term-card green">
          <div className="term-top-shape"></div>
          <div className="term-header">
            <span className="term-small">SECOND TERM</span>
            <h3>Term II</h3>
            <p>📅 {term2.Duration || ''}</p>
          </div>
          <div className="term-body">
            {term2Rows.map((row, index) => (
              <div key={index} className="term-row">
                <span>{row.title}</span>
                <strong>{row.termsDate}</strong>
              </div>
            ))}
            <div className="term-row">
              <span>📅 Total Days</span>
              <strong className="term-pill blue">{term2.TotalDays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>🎉 Holidays (weekdays)</span>
              <strong className="term-pill yellow">{term2.Holidays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>📊 Working Days</span>
              <strong className="term-pill green">{term2.WorkingDays || '—'} Days</strong>
            </div>
            <div className="term-row">
              <span>📝 Assessments</span>
              <strong className="term-pill yellow">{term2.Assessments || '—'} Tests</strong>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="term-card orange">
          <div className="term-arrow">❯</div>
          <div className="term-header">
            <span className="term-small">FULL YEAR SUMMARY</span>
            <h3>Academic Year</h3>
            <p>📅 {fullAcademicSession}</p>
          </div>
          <div className="term-body">
            <div className="term-row">
              <span>📅 Total Academic Year</span>
              <strong className="term-pill green">{fullYearTotal}</strong>
            </div>
            <div className="term-row">
              <span>📊 Working Days (in terms)</span>
              <strong className="term-pill green">{totalWorkingDays}</strong>
            </div>
            <div className="term-row">
              <span>🎉 Holidays (weekdays, in terms)</span>
              <strong>{totalHolidays}</strong>
            </div>
            <div className="term-row">
              <span>📝 Examinations</span>
              <strong>{totalExams}</strong>
            </div>
            <div className="term-row">
              <span>🎭 Events & Activities</span>
              <strong>{totalEvents}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOverview;