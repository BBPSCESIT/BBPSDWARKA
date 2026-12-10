import React, { useState, useEffect } from "react";
import FooterStyle from "../../Style/FooterStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import connectWithUs from "../../../assets/images/connectWithUs.svg";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { getContactheaderfooterData } from "../../../services/routes.services";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const ConnectWithUs = () => {
  const [connectData, setconnectData] = useState([]);
  useEffect(() => {
      fetchContect();}, []);
   const fetchContect = async () => {
       try {
        const res = await getContactheaderfooterData(); 
        setconnectData(res.data[0]);
      } catch (err) {
        console.error("Top menu error", err);
      }
    }
  return (
    <>
      <section
        className={
          "connectWithUsBlock " +
          FooterStyle.connectWithUsBlock +
          " " +
          CommonStyle.spaceTB
        }
      >
        <Container className={"containerBoxed"}>
          <div className={FooterStyle.content}>
            <img src={connectWithUs} alt="" className={"img-fluid"} />
            <ul
              className={
                "d-flex align-items-center justify-content-center " +
                FooterStyle.socialIcons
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
          </div>
        </Container>
      </section>
    </>
  );
};
export default ConnectWithUs;
