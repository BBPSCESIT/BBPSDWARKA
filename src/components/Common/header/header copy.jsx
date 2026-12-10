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
import { FiYoutube,FiLinkedin } from "react-icons/fi";
import { SlSocialFacebook } from "react-icons/sl";
import { getMenuData, getTopMenuData,getContactheaderfooterData,getallLogoData } from "../../../services/routes.services";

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
  const fetchTopMenu = async () => {
    try {
      const res = await getTopMenuData(); // SAME API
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
                  <Link to={menu.link} onClick={smoothScroll}>
                    {menu.title}
                  </Link>

                  {menu.children.length > 0 && (
                    <ul className={HeaderStyle.galleryDropdownMenu}>
                      {menu.children.map((child, i) => (
                        <li key={i}>
                          <Link to={child.link} onClick={smoothScroll}>
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                {/* {console.log("Connect Data:", connectData)} */}
                <Link
                  to={connectData?.field_bharti_connect_link || "#"}
                  onClick={smoothScroll}
                  className={HeaderStyle.btnConnect}
                >
                  Bharati Connect
                </Link>
              </li> 
              <li className="mobNone">
                <Link
                  to={`https://wa.me/${connectData?.field_whats_app_number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={HeaderStyle.whatsappLink}
                >
                  <FaWhatsapp aria-hidden="true" />
                  {connectData?.field_whats_app_number || "Chat with us"  }
                </Link>
              </li>
              <li className="mobNone">
                <Link to={`mailto:${connectData?.field_email_id }`}>
                  {connectData?.field_email_id || "Email us"}
                </Link>
              </li>
            </ul>

            <ul className={"d-flex " + HeaderStyle.topRight}>
              <li className="deskNone">
                <Link
                  to={`https://wa.me/${connectData?.field_whats_app_number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                >
                  <FaWhatsapp aria-hidden="true" />
                </Link>
              </li>
              <li className="deskNone">
                <Link
                  to={`mailto:${connectData?.field_email_id }`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send us an email"
                >
                  <MdOutlineMailOutline aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={connectData?.field_facebook_url }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook page"
                >
                  <SlSocialFacebook aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={connectData?.field_linked_in_url }
                  onClick={smoothScroll}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our LinkedIn page"
                >
                  <FiLinkedin  aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={connectData?.field_instagram_url }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram page"
                >
                  <FaInstagram aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={connectData?.field_you_tube_url }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our YouTube channel" 
                >
                  <FiYoutube aria-hidden="true" />
                </Link>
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
                <img className="img-fluid" src={`${constants.Image_BASE_URL}${logoData?.field_upload_header_logo}`} alt="BBPS" />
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
                      <Link
                        to={menu.link || "/"}
                        className={HeaderStyle.dropdownLink}
                        onClick={() => {
                          smoothScroll();
                          closeMenu();
                        }}
                      >
                        {menu.title}
                      </Link>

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
                                              <Link
                                                to={sub.link || "/"}
                                                onClick={() => {
                                                  smoothScroll();
                                                  closeMenu();
                                                }}
                                              >
                                                {sub.title}
                                              </Link>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ),
                                  )}
                              </div>
                            </div>
                            {/* Right image area */}
                            <div className={HeaderStyle.rightArea}>
                              {/* {console.log("Menu with children:", menu)} */}
                              {/* {menu.title==="About Us" && (} */}
                              {/* <img
                                className="img-fluid"
                                src={academicsMenu}
                                alt="Academics"
                              /> */}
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
                      }` }   >
                  <Link to={menu.link}  className={HeaderStyle.dropdownLink} onClick={() => {smoothScroll();closeMenu();}}>
                    {menu.title}
                  </Link>
{/* 
                  {menu.children.length > 0 && (
                    <ul className={HeaderStyle.galleryDropdownMenu}>
                      {menu.children.map((child, i) => (
                        <li key={i}>
                          <Link to={child.link} className={HeaderStyle.dropdownLink} onClick={smoothScroll}>
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )} */}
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
                                              <Link
                                                to={sub.link || "/"}
                                                
                                                onClick={() => {
                                                  smoothScroll();
                                                  closeMenu();
                                                }}
                                              >
                                                {sub.title}
                                              </Link>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ),
                                  )}
                              </div>
                            </div>
                            {/* Right image area */}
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
                {/* <div className={HeaderStyle.btnRight}>
                  <div
                    className={`${HeaderStyle.searchLink} ${activeSearch ? HeaderStyle.activeSearch : ""}`}
                  >
                    <div className={HeaderStyle.searchBox}>
                      <img
                        className={"img-fluid " + HeaderStyle.searchIcon}
                        onClick={searchClick}
                        src={searchIcon}
                        alt="Search"
                      />
                      <img
                        className={"img-fluid " + HeaderStyle.searchClose}
                        onClick={searchClick}
                        src={closeIcon}
                        alt="Search"
                      />
                    </div>
                    <div className={HeaderStyle.searchBar}>
                      <form action="">
                        <input
                          title="Enter the terms you wish to search for."
                          type="search"
                          className={HeaderStyle.formInput}
                          placeholder="Search Here...."
                        />
                        <button
                          type="submit"
                          className={HeaderStyle.searchBtn}
                          id="edit-submit"
                        >
                          Search
                        </button>
                      </form>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
});
export default Header;
