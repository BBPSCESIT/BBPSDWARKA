import React, { useEffect, useState } from "react";
import HeaderStyle from "../../Style/HeaderStyle.module.css";
import Container from "react-bootstrap/Container";
import logo from "../../../assets/images/headerLogo.svg";
import menuIcon from "../../../assets/images/menuIcon.png";
import closeIcon from "../../../assets/images/close.png";
import searchIcon from "../../../assets/images/searchIcon.svg";
import aboutMenu from "../../../assets/images/aboutMenu.jpg";
import academicsMenu from "../../../assets/images/academicsMenu.jpg";
import boardingLifeMenu from "../../../assets/images/boardingLifeMenu.jpg";
import admissionsMenu from "../../../assets/images/admissionsMenu.jpg";
import beyondAcademicsMenu from "../../../assets/images/beyondAcademicsMenu.jpg";
import contactUsMenu from "../../../assets/images/contactUsMenu.jpg";
import constants from "../../../services/constants.js";
import { Link } from "react-router-dom";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiYoutube, FiLinkedin } from "react-icons/fi";
import { SlSocialFacebook } from "react-icons/sl";
import { getMenuData, getTopMenuData, getContactheaderfooterData, getallLogoData } from "../../../services/routes.services";

// ---------- Helper to detect external URLs ----------
const isExternalUrl = (url) => {
  if (!url) return false;
  // mailto:, tel: – do NOT open in new tab
  if (url.startsWith('mailto:') || url.startsWith('tel:')) return false;
  try {
    const linkOrigin = new URL(url, window.location.origin).origin;
    return linkOrigin !== window.location.origin;
  } catch {
    // Invalid URL – treat as internal (relative path)
    return false;
  }
};

// ---------- SmartLink component ----------
const SmartLink = ({ to, children, className, onClick, ...props }) => {
  if (!to) {
    // No href – render as plain text (or span) to avoid broken links
    return <span className={className} {...props}>{children}</span>;
  }

  const external = isExternalUrl(to);

  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className} onClick={onClick} {...props}>
      {children}
    </Link>
  );
};

// ---------- Main Header Component ----------
const Header = React.memo(() => {
  const [wondowlScroll, setWindowScroll] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [activeSearch, setActiveSearch] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [menuData, setMenuData] = useState([]);
  const [topMenu, setTopMenu] = useState([]);
  const [connectData, setconnectData] = useState([]);
  const [activeMainDropdown, setActiveMainDropdown] = useState(null);
  const [activeTopDropdown, setActiveTopDropdown] = useState(null);
  const [logoData, setLogoData] = useState(null);

  const smoothScroll = () => {
    window.scroll({
      top: 0,
      left: 0,
    });
  };

  const menuClickMain = (index) => {
    setActiveMainDropdown((prev) => (prev === index ? null : index));
  };

  const menuClickTop = (index) => {
    setActiveTopDropdown((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    fetchTopMenu();
    fetchMenu();
    fetchContect();
    fetchLogoData();
  }, []);

  const fetchContect = async () => {
    try {
      const res = await getContactheaderfooterData();
      setconnectData(res.data[0]);
    } catch (err) {
      console.error("Top menu error", err);
    }
  };

  const fetchLogoData = async () => {
    try {
      const res = await getallLogoData();
      setLogoData(res.data[0]);
    } catch (err) {
      console.error("Top menu error", err);
    }
  };

  const fetchTopMenu = async () => {
    try {
      const res = await getTopMenuData();
      const items = res.data.linkset[0].item;
      setTopMenu(buildMenuTree(items));
    } catch (err) {
      console.error("Top menu error", err);
    }
  };

  const fetchMenu = async () => {
    try {
      const data = await getMenuData();
      setMenuData(buildMenuTree(data.data.linkset[0].item));
    } catch (error) {
      console.error("Menu API Error:", error);
    }
  };

  const buildMenuTree = (data) => {
    const map = {};

    data.forEach((item) => {
      const hierarchy = item.hierarchy.map(Number);
      const cleanLink = item.href;

      if (hierarchy.length === 1) {
        map[hierarchy[0]] = {
          title: item.title,
          link: cleanLink,
          children: [],
        };
      }

      if (hierarchy.length === 2) {
        const [parentIndex] = hierarchy;

        if (map[parentIndex]) {
          map[parentIndex].children.push({
            title: item.title,
            link: cleanLink,
          });
        }
      }
    });

    return Object.values(map);
  };

  const splitIntoTwoColumns = (items) => {
    const mid = Math.ceil(items.length / 2);
    return [items.slice(0, mid), items.slice(mid)];
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setWindowScroll(window.scrollY > 120);
    });
  }, []);

  const handleClick = () => setIsActive((current) => !current);
  const closeMenu = () => setIsActive(false);
  const searchClick = () => setActiveSearch((prev) => !prev);

  const menuClick = (index) => {
    setActiveDropdown((prev) => (prev === index ? null : index));
  };

  const getMenuImage = (title) => {
    const key = title?.trim().toLowerCase();

    const map = {
      "about us": aboutMenu,
      "academics": academicsMenu,
      "boarding life": boardingLifeMenu,
      "admissions": admissionsMenu,
      "beyond academics": beyondAcademicsMenu,
      "contact us": contactUsMenu,
    };

    return map[key] || aboutMenu; // fallback
  };

  return (
    <header className={wondowlScroll ? HeaderStyle.fixHeader : null}>
      <div className={HeaderStyle.headerTop}>
        <Container className={HeaderStyle.containerBoxed}>
          <div
            className={
              "d-flex justify-content-end align-items-center " +
              HeaderStyle.headerTopMain
            }
          >
            <ul className={"d-flex " + HeaderStyle.topCenter}>
              {topMenu.map((menu, index) => (
                <li
                  key={index}
                  className={`${menu.children.length ? HeaderStyle.galleryDropdown : ""} mobNone`}
                >
                  <SmartLink to={menu.link} onClick={smoothScroll}>
                    {menu.title}
                  </SmartLink>

                  {menu.children.length > 0 && (
                    <ul className={HeaderStyle.galleryDropdownMenu}>
                      {menu.children.map((child, i) => (
                        <li key={i}>
                          <SmartLink to={child.link} onClick={smoothScroll}>
                            {child.title}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <SmartLink
                  to={connectData?.field_bharti_connect_link || "#"}
                  onClick={smoothScroll}
                  className={HeaderStyle.btnConnect}
                >
                  Bharati Connect
                </SmartLink>
              </li>
              <li className="mobNone">
                <SmartLink
                  to={`https://wa.me/${connectData?.field_whats_app_number}`}
                  className={HeaderStyle.whatsappLink}
                >
                  <FaWhatsapp aria-hidden="true" />
                  {connectData?.field_whats_app_number || "Chat with us"}
                </SmartLink>
              </li>
              <li className="mobNone">
                <SmartLink to={`mailto:${connectData?.field_email_id}`}>
                  {connectData?.field_email_id || "Email us"}
                </SmartLink>
              </li>
            </ul>

            <ul className={"d-flex " + HeaderStyle.topRight}>
              <li className="deskNone">
                <SmartLink
                  to={`https://wa.me/${connectData?.field_whats_app_number}`}
                  aria-label="Chat with us on WhatsApp"
                >
                  <FaWhatsapp aria-hidden="true" />
                </SmartLink>
              </li>
              <li className="deskNone">
                <SmartLink
                  to={`mailto:${connectData?.field_email_id}`}
                  aria-label="Send us an email"
                >
                  <MdOutlineMailOutline aria-hidden="true" />
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  to={connectData?.field_facebook_url}
                  aria-label="Visit our Facebook page"
                >
                  <SlSocialFacebook aria-hidden="true" />
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  to={connectData?.field_linked_in_url}
                  onClick={smoothScroll}
                  aria-label="Visit our LinkedIn page"
                >
                  <FiLinkedin aria-hidden="true" />
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  to={connectData?.field_instagram_url}
                  aria-label="Visit our Instagram page"
                >
                  <FaInstagram aria-hidden="true" />
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  to={connectData?.field_you_tube_url}
                  aria-label="Visit our YouTube channel"
                >
                  <FiYoutube aria-hidden="true" />
                </SmartLink>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      <div className={HeaderStyle.mainHeader}>
        <Container className={HeaderStyle.containerBoxed}>
          <div
            className={
              "d-flex justify-content-between " + HeaderStyle.mainHeaderFlex
            }
          >
            <div className={HeaderStyle.logoLeftside}>
              <Link
                to="/"
                onClick={smoothScroll}
                className={HeaderStyle.bbpsLogo}
              >
                <img
                  className="img-fluid"
                  src={`${constants.Image_BASE_URL}${logoData?.field_upload_header_logo}`}
                  alt="BBPS"
                />
              </Link>
            </div>
            <div
              className={
                "hamburgerMobile deskNone " + HeaderStyle.mobileMenuButton
              }
            >
              <span onClick={handleClick} className="toggleMenu">
                <img src={menuIcon} alt="" />
              </span>
            </div>
            <div
              className={
                isActive
                  ? "mobileMenuActive " + HeaderStyle.headerRight
                  : " " + HeaderStyle.headerRight
              }
            >
              <div className={"mobileHead deskNone " + HeaderStyle.mobileHead}>
                <span onClick={closeMenu} className="toggleMenu">
                  <img className="img-fluid" src={closeIcon} alt="Close" />
                </span>
              </div>
              <div className={HeaderStyle.menuElement}>
                <ul className={HeaderStyle.menuList}>
                  {menuData?.map((menu, index) => (
                    <li
                      key={index}
                      className={`${HeaderStyle.dropdownList} ${
                        activeDropdown === index
                          ? HeaderStyle.activeDropdown
                          : ""
                      }`}
                    >
                      <SmartLink
                        to={menu.link || "/"}
                        className={HeaderStyle.dropdownLink}
                        onClick={() => {
                          smoothScroll();
                          closeMenu();
                        }}
                      >
                        {menu.title}
                      </SmartLink>

                      {menu.children?.length > 0 && (
                        <>
                          <span
                            className={HeaderStyle.menuClick}
                            onClick={() => menuClick(index)}
                          ></span>

                          <div className={HeaderStyle.dropdownMenu}>
                            <div className={HeaderStyle.leftArea}>
                              <div className={HeaderStyle.dropdownTitle}>
                                {menu.title}
                              </div>

                              <div className="row">
                                {menu.children.length > 0 &&
                                  splitIntoTwoColumns(menu.children).map(
                                    (column, colIndex) => (
                                      <div className="col-lg-6" key={colIndex}>
                                        <ul>
                                          {column.map((sub, subIndex) => (
                                            <li key={subIndex}>
                                              <SmartLink
                                                to={sub.link || "/"}
                                                onClick={() => {
                                                  smoothScroll();
                                                  closeMenu();
                                                }}
                                              >
                                                {sub.title}
                                              </SmartLink>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )
                                  )}
                              </div>
                            </div>
                            <div className={HeaderStyle.rightArea}>
                              <img
                                className="img-fluid"
                                src={getMenuImage(menu.title)}
                                alt={menu.title}
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                  {topMenu.map((menu, index) => (
                    <li
                      key={index}
                      className={`deskNone ${HeaderStyle.dropdownList}  ${
                        activeTopDropdown === index
                          ? HeaderStyle.activeDropdown
                          : ""
                      }`}
                    >
                      <SmartLink
                        to={menu.link}
                        className={HeaderStyle.dropdownLink}
                        onClick={() => {
                          smoothScroll();
                          closeMenu();
                        }}
                      >
                        {menu.title}
                      </SmartLink>

                      {menu.children?.length > 0 && (
                        <>
                          <span
                            className={HeaderStyle.menuClick}
                            onClick={() => menuClickTop(index)}
                          ></span>

                          <div className={HeaderStyle.dropdownMenu}>
                            <div className={HeaderStyle.leftArea}>
                              <div className={HeaderStyle.dropdownTitle}>
                                {menu.title}
                              </div>

                              <div className="row">
                                {menu.children.length > 0 &&
                                  splitIntoTwoColumns(menu.children).map(
                                    (column, colIndex) => (
                                      <div className="col-lg-6" key={colIndex}>
                                        <ul>
                                          {column.map((sub, subIndex) => (
                                            <li key={subIndex}>
                                              <SmartLink
                                                to={sub.link || "/"}
                                                onClick={() => {
                                                  smoothScroll();
                                                  closeMenu();
                                                }}
                                              >
                                                {sub.title}
                                              </SmartLink>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )
                                  )}
                              </div>
                            </div>
                            <div className={HeaderStyle.rightArea}>
                              <img
                                className="img-fluid"
                                src={academicsMenu}
                                alt="Academics"
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
                {/* Search section – commented out in original */}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
});

export default Header;