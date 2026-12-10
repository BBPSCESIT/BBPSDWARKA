import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import InnerPageBanner from "../../Common/InnerPageBanner";  
import academicsBanner from "../../../assets/images/academicsBanner.webp";
import dormitories1 from "../../../assets/images/dormitories1.jpg";
import dormitories2 from "../../../assets/images/dormitories2.jpg";
import dormitories3 from "../../../assets/images/dormitories3.jpg";
import dormitories4 from "../../../assets/images/dormitories4.jpg";
import constants from '../../../services/constants';
import parse from 'html-react-parser';

const Dormitories = ({details}) => {
  if (!details) {return null; }
  return (
    <section className={'lightGrayBg dormitoriesBlock ' + BoardingStyle.dormitoriesBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={'whiteBg dormitoriesWhite ' + BoardingStyle.dormitoriesWhite}>
          <div className={'text-center ' + CommonStyle.titleBlock}>
            <h2 className='textBlack'>{parse(details?.title)}</h2>
            {parse(details?.body)}
            </div>
        <div className={BoardingStyle.dormitoriesList}>
          {details.view.map((item, index) => (
            <div className={'row g-0 ' + BoardingStyle.row} key={index}>
              <div className='col-lg-6'>
                <div className={BoardingStyle.imgBlock}>
                  <span>{index + 1}</span>
                  <img className="img-fluid w-100" src={constants.Image_BASE_URL + item.field_upload_image_dormitories} alt="" />
                </div>
              </div>
              <div className='col-lg-6'>
                <div  className={BoardingStyle.contentBlock}>
                  {parse(item.field_description_dormitories)}
                </div>
              </div>
            </div>
          ))}
         
        </div>
        <div className={BoardingStyle.warning}>{parse(details?.field_note_dormitories)}</div>
       </div>
      </Container>
    </section>
    );
};
export default Dormitories;