// utils/calendarHelpers.js

export const MONTH_MAP = {
  'January': 0, 'February': 1, 'March': 2, 'April': 3,
  'May': 4, 'June': 5, 'July': 6, 'August': 7,
  'September': 8, 'October': 9, 'November': 10, 'December': 11
};

export const ACADEMIC_MONTHS = [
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

// Clean HTML entities from text
export const cleanText = (text) => {
  if (!text) return '';
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
};

export const parseTermSession = (sessionStr) => {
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

export const getSessionStartEnd = (sessionStr) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return null;
  const startDate = new Date(parsed.startYear, parsed.startMonth, 1);
  const endDate = new Date(parsed.endYear, parsed.endMonth + 1, 0);
  return { startDate, endDate };
};

export const daysBetweenInclusive = (date1, date2) => {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.abs(date2 - date1);
  return Math.round(diff / msPerDay) + 1;
};

export const getAcademicYearEnd = (term2EndDate) => {
  const year = term2EndDate.getFullYear();
  return new Date(year, 2, 31);
};

export const getFullAcademicSession = (term1Data, term2Data) => {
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

export const calculateWorkingDays = (sessionStr, holidays) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return 0;
  const { startMonth, startYear, endMonth, endYear } = parsed;
  const startDate = new Date(startYear, startMonth, 1);
  const endDate = new Date(endYear, endMonth + 1, 0);
  const holidaySet = new Set();
  holidays.forEach(h => {
    if (h.date) {
      holidaySet.add(h.date.toISOString().slice(0, 10));
    }
  });
  let workingDays = 0;
  const current = new Date(startDate);
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    const isWeekday = dayOfWeek !== 0 && dayOfWeek !== 6;
    const dateStr = current.toISOString().slice(0, 10);
    if (isWeekday && !holidaySet.has(dateStr)) {
      workingDays++;
    }
    current.setDate(current.getDate() + 1);
  }
  return workingDays;
};

export const countWeekdayHolidays = (sessionStr, holidays) => {
  const parsed = parseTermSession(sessionStr);
  if (!parsed) return 0;
  const { startMonth, startYear, endMonth, endYear } = parsed;
  const startDate = new Date(startYear, startMonth, 1);
  const endDate = new Date(endYear, endMonth + 1, 0);
  let count = 0;
  holidays.forEach(h => {
    if (h.date && h.date >= startDate && h.date <= endDate) {
      const dayOfWeek = h.date.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) count++;
    }
  });
  return count;
};

export const countSundaysInSession = (sessionStr) => {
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