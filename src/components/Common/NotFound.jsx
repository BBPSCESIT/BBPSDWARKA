import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import MetaTags from "./MetaTag.jsx";

const NotFound = () => {
  return (
    <section className="container py-5 text-center" style={{ minHeight: "55vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <MetaTags
        title="Page Not Found | BBPS Dwarka"
        description="The page you are looking for could not be found on Bal Bharati Public School, Dwarka."
      />
      <h1 style={{ fontSize: "48px", fontWeight: 700, color: "#057C7C", marginBottom: "12px" }}>
        Page not found
      </h1>
      <p style={{ fontSize: "16px", color: "#475569", maxWidth: "480px", marginBottom: "24px" }}>
        The page you are looking for might have been moved or does not exist.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/" className="btn btn-primary" style={{ backgroundColor: "#009999", borderColor: "#009999" }}>
          Home
        </Link>
        <Link to="/admissions" className="btn btn-outline-secondary">
          Admissions
        </Link>
        <Link to="/contact-details" className="btn btn-outline-secondary">
          Contact
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
