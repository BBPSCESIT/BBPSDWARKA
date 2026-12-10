import React from "react";

const DateFormat = ({ date }) => {
  if (!date) return null;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);

    const day = d.getDate();
    const month = d.toLocaleString("en-US", { month: "short" });
    const year = d.getFullYear();

    const getSuffix = (num) => {
      if (num > 3 && num < 21) return "th";
      switch (num % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    return `${day}${getSuffix(day)} ${month}`;
  };

  return <>{formatDate(date)}</>;
};

export default DateFormat;
