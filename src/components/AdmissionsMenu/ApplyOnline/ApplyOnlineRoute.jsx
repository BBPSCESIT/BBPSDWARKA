import React, { useState, useEffect } from "react";
import AdmissionStyle from "../../Style/AdmissionStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import InnerPageBanner from "../../Common/InnerPageBanner";
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import Container from "react-bootstrap/Container";
import { getAllData,} from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";
import MetaTags from "../../Common/MetaTag.jsx";

const ApplyOnlineRoute = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    gender: "",
    address: "",
  });

  /* =======================
     Fetch Page Content
  ======================= */
  useEffect(() => {
    fetchApplyOnlineData();
  }, []);

  const fetchApplyOnlineData = async () => {
    try {
      const res = await getAllData("apply-online");
      if (res?.data?.length) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Apply Online API Error:", error);
    }
  };

  /* =======================
     Form Handlers
  ======================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getToken = async () => {
    const res = await fetch(`${constants.API_BASE_URL}session/token`,
      {
        credentials: "include",
      },
    );
    return res.text();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = await getToken();
    try {
      const payload = {
        webform_id: "apply_online",
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone_number: formData.phone_number,
        gender: formData.gender,
        address: formData.address,
      };

      //const res = await postApplyFormData(payload, token);

      const res = await fetch(`${constants.API_BASE_URL}/webform_rest/submit?_format=json`,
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

      console.log("Drupal Response:", res.data);

      if (res?.data?.sid) {
        alert("Form submitted successfully!");
      }

      setFormData({
        first_name: "",
        last_name: "",
        phone_number: "",
        gender: "",
        address: "",
      });
    } catch (error) {
      console.error("Drupal Webform Error:", error.response || error);
      alert("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     Banner Image
  ======================= */
  const bannerImage = pageData?.field_upload_banner_image_apply
    ? constants.Image_BASE_URL + pageData.field_upload_banner_image_apply
    : boardingLifeBanner;

  return (
     <> 
      <MetaTags
          title={pageData?.field_meta_title ?? pageData?.title}
          description={pageData?.field_meta_description ?? undefined}
          keywords={pageData?.field_meta_keywords ?? undefined}
          canonicalUrl={pageData?.field_canonical_url ?? undefined}
          ogType={pageData?.field_og_type ?? "website"}
          ogTitle={pageData?.field_og_title ?? pageData?.title}
          ogDescription={pageData?.field_og_description ?? undefined}
          ogUrl={pageData?.field_og_url ?? undefined}
          ogImage={
            pageData?.field_og_image_url
              ? `${constants.Image_BASE_URL}${pageData.field_og_image_url}`
              : undefined
          }
          schema={pageData?.field_og_scheema_code ?? undefined}
        />
    <div className={"applyOnlinePage " + AdmissionStyle.applyOnlinePage}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_apply}`}
        pageTitle={pageData?.title || "Apply Online"}
      />

      <section
        className={
          "lightGrayBg uspBlock " +
          AdmissionStyle.uspBlock +
          " " +
          CommonStyle.spaceTB
        }
      >
        <Container className="containerBoxed">
          <div
            className={
              "whiteBg applyOnlineBlock " + AdmissionStyle.applyOnlineBlock
            }
          >
            <div className="row align-items-center">
              {/* Left Content */}
              <div className="col-lg-6">
                <div className={"text-start " + CommonStyle.titleBlock}>
                  <h2 className="textBlack">
                    {pageData?.title || "Apply Online"}
                  </h2>
                  {pageData?.body ? parse(pageData.body) : null}
                </div>
              </div>

              {/* Form */}
              <div className="col-lg-6">
                <div className="formBlock">
                  <div className="formTitle">
                    <h3>Personal Information</h3>
                    <p>Fill this form and send it to us</p>
                  </div>

                  <form className="formTheme" onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="formGroup">
                          <label>First Name</label>
                          <input
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            className="form-control"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="formGroup">
                          <label>Last Name</label>
                          <input
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            className="form-control"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="formGroup">
                          <label>Phone No</label>
                          <input
                            type="text"
                            name="phone_number"
                            value={formData.phone_number}
                            onChange={handleChange}
                            className="form-control"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="formGroup">
                          <label>Gender</label>
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-12">
                        <div className="formGroup">
                          <label>Address</label>
                          <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="form-control"
                            rows="3"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-12">
                        <div className="actionGroup">
                          <button
                            type="submit"
                            className={
                              "btn btnPrimary " + CommonStyle.buttonLine
                            }
                            disabled={loading}
                          >
                            <span>{loading ? "Submitting..." : "SEND"}</span>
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
    </div>
    </>
  );
};

export default ApplyOnlineRoute;
