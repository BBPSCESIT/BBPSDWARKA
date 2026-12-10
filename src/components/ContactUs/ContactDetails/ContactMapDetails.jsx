import React from "react";
import ContactStyle from "../../Style/ContactStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import { FiPhoneCall } from "react-icons/fi";
import {
  MdOutlineMailOutline,
  MdOutlineLocationOn,
  MdOutlineWhatsapp
} from "react-icons/md";
import parse from "html-react-parser";

const iconMap = {
  FiPhoneCall: FiPhoneCall,
  MdOutlineWhatsapp: MdOutlineWhatsapp,
  MdOutlineMailOutline: MdOutlineMailOutline,
  MdOutlineLocationOn: MdOutlineLocationOn
};

const ContactMapDetails = ({ details, mapdata }) => {

  const getTextValue = (html) => {
    return html?.replace(/<\/?p>/g, "").trim();
  };

  const getLink = (iconName, value) => {
    if (iconName === "FiPhoneCall") {
      return `tel:${value}`;
    }

    if (iconName === "MdOutlineWhatsapp") {
      return `https://wa.me/${value}`;
    }

    if (iconName === "MdOutlineMailOutline") {
      return `mailto:${value}`;
    }

    return null;
  };

  return (
    <section
      className={
        "lightGrayBg contactDetailsSection " +
        ContactStyle.contactDetailsSection +
        " " +
        CommonStyle.spaceTB
      }
    >
      <Container className="containerBoxed">
        <div className={"whiteBg contactDetails " + ContactStyle.contactDetails}>
          
          <div className={"text-center " + CommonStyle.titleBlock}>
            <h2 className="textBlack">Contact Details and Map</h2>
          </div>

          <div className="row">
            {details?.map((item, index) => {

              const iconName = item?.field_icon_name?.trim();
              const IconComponent = iconMap[iconName];

              const textValue = getTextValue(item?.field_details_contact);
              const link = getLink(iconName, textValue);

              return (
                <div className="col-lg-3 col-sm-6" key={index}>
                  <div className={ContactStyle.contactInfoItem}>

                    <span>
                      {IconComponent && <IconComponent />}
                    </span>

                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer">
                        {textValue}
                      </a>
                    ) : (
                      parse(item?.field_details_contact)
                    )}

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        <div className={ContactStyle.mapEmbed}>
          {/* <iframe
            src={mapdata}
            width="100%"
            height="350"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe> */}
          {typeof mapdata === "string" ? parse(mapdata) : null}
        </div>

      </Container>
    </section>
  );
};

export default ContactMapDetails;