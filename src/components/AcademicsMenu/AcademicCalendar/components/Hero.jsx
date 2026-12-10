import React from "react";
import parse from "html-react-parser";
import constants from "../../../../services/constants";

const Hero = ({
  metaTitle,
  metaDescription,
  stats,
  title,
  subtitle,
  pdffile,
}) => {

  const pdfUrl = pdffile
    ? `${constants.Image_BASE_URL}${pdffile}`
    : "";

  return (
    <div className="hero">
      <div className="school-badge">
        <span className="badge-dot"></span>
        {parse(title || "Academic Year 2026–27")} 
       
      </div>

      <h2>
        {parse("Academic")} <span>{parse("Calendar")}</span>
      </h2>

      <p>
        {parse(
          subtitle ||
            "Complete month-wise schedule of events, holidays, PTMs, and special activities."
        )}
      </p>

    {pdfUrl && (
  <p >
    <a style={{ color: "white", textDecoration: "underline" }}
      href={pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      📄 <span style={{ color: "#feea00" }}>Click here</span> to check the Academic Calendar
    </a>
  </p>
)}

      <div className="hero-stats">
        <div className="stat">
          <div className="stat-num">{parse("12")}</div>
          <div className="stat-lbl">{parse("Months")}</div>
        </div>

        <div className="stat">
          <div className="stat-num">
            {parse(String(stats?.totalHolidays ?? 0))}
          </div>
          <div className="stat-lbl">{parse("Holidays")}</div>
        </div>

        <div className="stat">
          <div className="stat-num">
            {parse(String(stats?.totalExams ?? 0))}
          </div>
          <div className="stat-lbl">{parse("Exams")}</div>
        </div>

        <div className="stat">
          <div className="stat-num">
            {parse(String(stats?.totalEvents ?? 0))}
          </div>
          <div className="stat-lbl">{parse("Events")}</div>
        </div>
      </div>
    </div>
  );
};

export default Hero;