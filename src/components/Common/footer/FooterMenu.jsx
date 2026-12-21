import React, { useState, useEffect } from "react";
import FooterStyle from "../../Style/FooterStyle.module.css";
import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineMailOutline, MdOutlineLocationOn,MdOutlineWhatsapp } from "react-icons/md";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import footerLogo from "../../../assets/images/footerLogo.svg";
import oliveLogo from "../../../assets/images/olive-logo.svg";
import {
  getMenuData,
  getTopMenuData,
  getCsrfToken,
  getAllData,
  getContactheaderfooterData,
  getallLogoData,
} from "../../../services/routes.services";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const FooterMenu = () => {
  const smoothScroll = () => {
    window.scroll({
      top: 0,
      left: 0,
    });
  };
  const [isEnquiryOpen, setIsEnquiryOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mainMenu, setMainMenu] = useState([]);
  const [topMenu, setTopMenu] = useState([]);
 const [pageData, setPageData] = useState(null);
  const [logoData, setLogoData] = useState(null);
const [connectData, setconnectData] = useState([]);

  useEffect(() => {
    fetchContactDetailsData();
    fetchContect();
    fetchLogoData();    
  }, []);
 const fetchContect = async () => {
     try {
      const res = await getContactheaderfooterData(); // SAME API
      setconnectData(res.data[0]);
    } catch (err) {
      console.error("Top menu error", err);
    }
  }
   const fetchLogoData = async () => {
     try {
      const res = await getallLogoData(); // SAME API
      setLogoData(res.data[0]);
    } catch (err) {
      console.error("Top menu error", err);
    }
  }
  const fetchContactDetailsData = async () => {
    try {
      const res = await getAllData("contact-us");
      if (res?.data?.length) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Contact Details API Error:", error);
    }
  };
  const openEnquiry = () => {
    setIsEnquiryOpen(true);
  };
  const closeEnquiry = () => {
    setIsEnquiryOpen(false);
  };

  /* ---------------- MENU TREE BUILDER ---------------- */
  const buildMenuTree = (items = []) => {
    const parents = {};
    const orderedParents = [];

    // STEP 1: Create parents first
    items.forEach((item) => {
      if (item.hierarchy.length === 1) {
        const key = item.hierarchy[0];
        parents[key] = {
          title: item.title,
          link: item.href,
          children: [],
        };
        orderedParents.push(key);
      }
    });

    // STEP 2: Attach children
    items.forEach((item) => {
      if (item.hierarchy.length === 2) {
        const parentKey = item.hierarchy[0];
        if (parents[parentKey]) {
          parents[parentKey].children.push({
            title: item.title,
            link: item.href,
          });
        }
      }
    });

    // STEP 3: Maintain exact order
    return orderedParents.map((key) => parents[key]);
  };

  /* ---------------- API CALLS ---------------- */
  useEffect(() => {
    fetchMainMenu();
    fetchTopMenu();
  }, []);

  const fetchMainMenu = async () => {
    try {
      const res = await getMenuData();
      const items = res?.data?.linkset?.[0]?.item || [];
      setMainMenu(buildMenuTree(items));
    } catch (error) {
      console.error("Main menu error:", error);
    }
  };

  const fetchTopMenu = async () => {
    try {
      const res = await getTopMenuData();
      const items = res?.data?.linkset?.[0]?.item || [];
      setTopMenu(buildMenuTree(items));
    } catch (error) {
      console.error("Top menu error:", error);
    }
  };
  // Form Submit

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.target);
      const token = await getCsrfToken();
      const payload = {
        webform_id: "admission_enquiry",
        full_name: formData.get("full_name"),
        phone_whatsapp_number: formData.get("phone_whatsapp_number"),
        email_id: formData.get("email_id"),
        enrollment_enquiry_for_class: formData.get(
          "enrollment_enquiry_for_class",
        ),
      };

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
      setIsSubmitting(false);
    }
  };
  // Form submit end
  return (
    <>
      <footer>
        <div className="row g-0">
          <div className={"col-lg-8 darkGrayBg"}>
            <div className={FooterStyle.footerLeft}>
              <div className="row">
                {mainMenu.map((menu, index) => (
                  <div className="col-md-4 col-6" key={index}>
                    <div className={FooterStyle.foooterMenuList}>
                      <div className={FooterStyle.foooterMenuTtile}>
                        <Link to={menu.link}>{menu.title}</Link>
                      </div>

                      {menu.children.length > 0 && (
                        <ul>
                          {menu.children.map((child, i) => (
                            <li key={i}>
                              <Link to={child.link}>{child.title}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
                <div className={"col-md-4 col-6 " + FooterStyle.galleryMenuList}>
                  {topMenu.map((menu, index) => (
                    <div className={FooterStyle.foooterMenuList} key={index}>
                      <div className={FooterStyle.foooterMenuTtile}>
                        <Link to={menu.link}>{menu.title}</Link>
                      </div>

                      {menu.children.length > 0 && (
                        <ul>
                          {menu.children.map((child, i) => (
                            <li key={i}>
                              <Link to={child.link}>{child.title}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={"col-lg-4 lightGreenBg"}>
            <div className={FooterStyle.footerRight}>
              <div className={FooterStyle.foooterAddress}>
                <div className={FooterStyle.foooterMenuTtile}>Get in Touch</div>
                   <ul>
  {pageData?.view?.map((item, index) => {

    const iconName = item?.field_icon_name?.trim();
    const raw = item?.field_details_contact;

    let value = "";

    // ✅ Extract plain text safely
    if (typeof raw === "string") {
      const temp = document.createElement("div");
      temp.innerHTML = raw;
      value = temp.textContent || "";
    } else if (raw?.processed) {
      const temp = document.createElement("div");
      temp.innerHTML = raw.processed;
      value = temp.textContent || "";
    }

    let IconComponent = null;
    let link = "#";

    if (iconName === "FiPhoneCall") {
      IconComponent = FiPhoneCall;
      link = `tel:${value}`;
    }

    if (iconName === "MdOutlineMailOutline") {
      IconComponent = MdOutlineMailOutline;
      link = `mailto:${value}`;
    }

    if (iconName === "MdOutlineLocationOn") {
      IconComponent = MdOutlineLocationOn;
      link = `https://www.google.com/maps?q=${encodeURIComponent(value)}`;
    }

    if (iconName === "MdOutlineWhatsapp") {
      IconComponent = MdOutlineWhatsapp;
      link = `https://wa.me/${value.replace(/\D/g, "")}`;
    }

    return (
      <li key={index}>
        {IconComponent && <IconComponent />}

        {link !== "#" ? (
          <a href={link} target="_blank" rel="noopener noreferrer">
            {parse(raw?.processed || raw)}
          </a>
        ) : (
          parse(raw?.processed || raw)
        )}
      </li>
    );

  })}
</ul>
              </div>
              <div className={FooterStyle.foooterMapEmbed}>
               { parse(pageData?.field_map_contact || "") }
              </div>
            </div>
          </div>
        </div>
        <div className={"row g-0 " + FooterStyle.footerBottom}>
          <div className={"col-lg-8 whiteBg"}>
            <div
              className={
                "d-flex justify-content-between align-items-center " +
                FooterStyle.copyLeft
              }
            >
              <Link
                to="/"
                onClick={smoothScroll}
                className={FooterStyle.logoLeftside}
              >
                <img className="img-fluid"src={
                  logoData?.field_upload_footer_logo
                    ? `${constants.Image_BASE_URL}${logoData.field_upload_footer_logo}`
                    : `${constants.Image_BASE_URL}${logoData?.field_upload_header_logo}`
                } alt="BBPS" />
              </Link>
              <ul
                className={
                  "d-flex align-items-center " + FooterStyle.socialIcons
                }
              >
                <li>
                  <Link
                    to={connectData?.field_facebook_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Facebook page"
                  >
                    <FaFacebookF aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to={connectData?.field_linked_in_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our LinkedIn page"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to={connectData?.field_instagram_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Instagram page"
                  >
                    <FaInstagram aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to={connectData?.field_you_tube_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                     aria-label="Visit our YouTube channel"
                  >
                    <FiYoutube aria-hidden="true" />
                  </Link>
                </li>
              </ul>
              <div className={FooterStyle.oliveLogo}>
                Designed & Developed by
                <Link
                  to="https://www.olive.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img className="img-fluid" src={oliveLogo} alt="BBPS" />
                </Link>
              </div>
            </div>
          </div>
          <div className={"col-lg-4 lightGreenBg"}>
            <div className={FooterStyle.copyRight}>
              <p>
                &copy;Copyright {new Date().getFullYear()}. Bal Bharati Public
                School.
              </p>
            </div>
          </div>
        </div>
      </footer>
      {/* Admission Enquiry */}
      <div className={`enquiry-fixed ${isEnquiryOpen ? "active" : ""}`}>
        <div className="enquiry-tab" id="enquiryTab" onClick={openEnquiry}>
          <span className="plus">+</span>
          <span className="text">Admission Enquiry</span>
        </div>

        <div className="enquiry-popup" id="enquiryPopup">
          <div className="popup-header">
            <h2>Admission Enquiry</h2>
            <div className="close-btn" id="closePopup" onClick={closeEnquiry}>
              <span>-</span> Close
            </div>
          </div>

          <form className="enquiry-form" onSubmit={handleSubmit} method="POST">
            <input
              type="text"
              name="full_name"
              placeholder="Full Name"
              required
            />
            <input
              type="tel"
              name="phone_whatsapp_number"
              placeholder="Phone / Whatsapp Number"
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
            <input
              type="email"
              name="email_id"
              placeholder="Email id"
              required
            />
            <select name="enrollment_enquiry_for_class" required>
              <option value="">Enrollment Enquiry for Class</option>
			        <option value="Bal Vatika 1">Bal Vatika 1</option>
              <option value="Bal Vatika 2">Bal Vatika 2</option>
              <option value="Bal Vatika 3">Bal Vatika 3</option>
              <option value="Class I">Class I</option>
              <option value="Class II">Class II</option>
              <option value="Class III">Class III</option>
              <option value="Class IV">Class IV</option>
              <option value="Class V">Class V</option>
              <option value="Class VI">Class VI</option>
              <option value="Class VII">Class VII</option>
              <option value="Class VIII">Class VIII</option>
              <option value="Class IX">Class IX</option>
              <option value="Class X">Class X</option>
              <option value="Class XI">Class XI</option>
              <option value="Class XII">Class XII</option>
            </select>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Submitting...
                </>
              ) : (
                "SUBMIT"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
export default FooterMenu;
