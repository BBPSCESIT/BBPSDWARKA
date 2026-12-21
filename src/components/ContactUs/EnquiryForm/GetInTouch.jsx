import React, { useState, useEffect } from "react";
import ContactStyle from "../../Style/ContactStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import { getCsrfToken } from "../../../services/routes.services";
import constants from "../../../services/constants";
import parse from "html-react-parser";

const GetInTouch = ({ subtitle, details, mapdata }) => {
  if (!mapdata) return null;
  if (!details) return null;
  if (!subtitle) return null;

  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true); // stop page reload

    const formData = new FormData(e.target);
    if (!String(formData.get("enquiry") || "").trim()) {
      alert("Please enter your enquiry.");
      setLoading(false);
      return;
    }
    const token = await getCsrfToken();
    const payload = {
      webform_id: "enquiry_form",
      first_name: formData.get("firstName"),
      last_name: formData.get("lastName"),
      phone_no: formData.get("phone"),
      email: formData.get("email"),
      enquiry: formData.get("enquiry"),
    };

    try {
      const response = await fetch(
        `${constants.API_BASE_URL}/webform_rest/submit?_format=json`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": token,
          },
          credentials: "include",
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json();

      if (response.ok) {
        alert("Form submitted successfully ✅");
        e.target.reset(); // clear form
      } else {
        alert(result.message || "Something went wrong ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className={
        "lightGrayBg getTouch " +
        ContactStyle.getTouch +
        " " +
        CommonStyle.spaceTB
      }
    >
      <Container className={"containerBoxed"}>
        <div
          className={
            "whiteBg applyOnlineBlock " + ContactStyle.applyOnlineBlock
          }
        >
          <div className="row">
            <div className="col-lg-6">
              <div className={"text-start " + CommonStyle.titleBlock}>
                <h2 className="textBlack">{parse(subtitle)}</h2>
                {parse(details)}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="formBlock">
                <div className="formTitle">
                  <h3>Enquiry Form</h3>
                  <p>Have a question? Fill out our quick enquiry form — our Admission Team will reach out personally.</p>
                </div>
                <form
                  className="formTheme"
                  onSubmit={handleSubmit}
                  method="POST"
                >
                  <div className="row">
                    <div className="col-md-6">
                      <div className="formGroup">
                        <label htmlFor="firstName">First Name</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          className="form-control"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="formGroup">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          className="form-control"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="formGroup">
                        <label htmlFor="phone">Phone No</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="form-control"
                          pattern="[6-9][0-9]{9}"
                          maxLength="10"
                          minLength="10"
                          inputMode="numeric"
                          autoComplete="tel"
                          onInput={(e) => {
                            e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                          }}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="formGroup">
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="formGroup">
                        <label htmlFor="address">Enquiry</label>
                        <textarea
                          id="enquiry"
                          name="enquiry"
                          className="form-control"
                          rows="3"
                          required
                        ></textarea>
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="actionGroup">
                        <button
                          type="submit"
                          className={
                            loading
                              ? "btn btnPrimary"
                              : "btn btnPrimary " + CommonStyle.buttonLine
                          }
                          disabled={loading}
                          style={
                            loading
                              ? {
                                  backgroundColor: "#FEDD00",
                                  color: "#000",
                                  fontWeight: 600,
                                  padding: "12px 24px",
                                  opacity: 0.85,
                                  cursor: "not-allowed",
                                }
                              : undefined
                          }
                        >
                          {loading ? (
                            <span>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              ></span>
                              Submitting...
                            </span>
                          ) : (
                            <span>SEND</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
};
export default GetInTouch;
