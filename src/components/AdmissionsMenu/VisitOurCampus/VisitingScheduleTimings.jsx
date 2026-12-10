import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import { Link } from 'react-router-dom';
import visiting1 from "../../../assets/images/visiting1.jpg";
import visiting2 from "../../../assets/images/visiting2.jpg";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';
const VisitingScheduleTimings = ({subtitle,data}) => {
 
  return (
    <section className={'whiteBg healthSafetyBlock ' + BoardingStyle.healthSafetyBlock + ' ' + CommonStyle.spaceT}>
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock}>
          <h2 className='textBlack'>{subtitle}</h2>
        </div> 
        <div className={BoardingStyle.healthSafetyList + ' ' + CommonStyle.spaceB}>
          {data?.slice(0, 2).map((item, index) => (
          <div className={BoardingStyle.itemBlock} key={index}>
            <h3>{item?.field_title_rules_regulations && parse(item.field_title_rules_regulations)}</h3>
            <div className={'row ' + BoardingStyle.row}>
              <div className="col-lg-4">
                <figure className={BoardingStyle.imgBlock}><img className="img-fluid w-100" src={`${constants.Image_BASE_URL}${item?.field_upload_image_rules_regulat}`} alt="Visiting Schedule & Timings" /></figure>
              </div>
              <div className="col-lg-8">
                <div  className={BoardingStyle.contentBlock}>
                 {item.field_description_rules_regulati && parse(item.field_description_rules_regulati)}
                 {item.field_url_text_regulations?.trim()  && (
                  <div className="pt-3">
                    <Link
                      to={item.field_link_regulations}
                      className={`${CommonStyle.buttonLine}`}
                    >
                      <span>{item.field_url_text_regulations}</span>
                    </Link>
                  </div>
                 )}
                </div>
              </div>
            </div>
          </div>
          ))}
         
        </div>
      </Container>
    </section>
    );
};
export default VisitingScheduleTimings;