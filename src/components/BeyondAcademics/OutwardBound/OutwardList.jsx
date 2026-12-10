import React from 'react';
import Container from 'react-bootstrap/Container';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import constants from "../../../services/constants";
import parse from "html-react-parser";

const OutwardList = ({ details }) => {
    if (!details) {
    return null;
  }
  console.log(details)
  return (
     <>
     <section className={`lightGraySecBg smallBannerBlock outwardListBlock ${CommonStyle.smallBannerBlock} ${BeyondAcademicsStyle.outwardListBlock}`}>
      <Container className="containerBoxed">
        <div className={`centerBlock text-center ${CommonStyle.centerBlock}`}>
          
            <div className={CommonStyle.titleBlock}>
              <h2 className="textBlack">{parse(details?.title || "")}</h2>
            </div>

            <figure className={`imgBlock ${CommonStyle.imgBlock}`}>
              <img className="img-fluid" src={constants.Image_BASE_URL + details?.field_upload_image_outward}  alt='Outward' loading="lazy"/>
            </figure>

            <div className={`contentBlock ${CommonStyle.contentBlock}`}>{parse(details?.body || "")}
            </div>
            <div className={BeyondAcademicsStyle.outwardList}>
              {details?.view?.map((item, index) => (
              <div className={"row g-0 " + BeyondAcademicsStyle.row} key={index}>
                <div className="col-lg-4">
                  <div className={BeyondAcademicsStyle.imgBlock}>
                    <span>{index+1}</span>
                    <figure>
                      <img className="img-fluid" src={constants.Image_BASE_URL + item?.field_upload_icon_outward}  alt='Outward' loading="lazy"/>
                    </figure>
                  </div>
                </div>
                <div className="col-lg-8">
                  <div className={BeyondAcademicsStyle.contentBlock}>
                    <p>
                      <strong>{parse(item?.field_title_outward || "")}</strong><br></br>
                        {parse(item?.field_description_outword || "")}
                    </p>
                  </div>
                </div>
              </div>
              ))}

            </div>
        </div>
      </Container>
      
      </section>
    </>
    );
};
export default OutwardList;