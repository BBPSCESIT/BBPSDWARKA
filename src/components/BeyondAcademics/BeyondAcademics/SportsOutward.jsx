import React, { useState, useEffect } from 'react';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import { Link } from 'react-router-dom';
import sportsOutward1 from "../../../assets/images/sportsOutward1.jpg";
import sportsOutward2 from "../../../assets/images/sportsOutward2.jpg";
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const SportsOutward = ({sports,outward}) => {
   if (!sports) return null;
    if (!outward) return null;
  const smoothScroll = () => {
      window.scroll({
        top: 0,
        left: 0,

      });
  }; 
  
  return (
    <section className={'lightGraySecBg academicSupportBlock ' +  AcademicsStyle.academicSupportBlock + ' ' + BeyondAcademicsStyle.sportsOutward + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={AcademicsStyle.academicList}> 
          <div className={'row g-0 ' + AcademicsStyle.row + ' ' + BeyondAcademicsStyle.row}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={sports?.field_upload_image_beyond?`${constants.Image_BASE_URL}${sports?.field_upload_image_beyond}`:sportsOutward1} alt="Sports" className='img-fluid w-100' />
              </figure>
            </div>
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">{sports?.field_title_beyond}</h3>
                  {parse(sports?.field_description_beyond)}
                </div>
                {sports?.field_url_beyond && 
                  <Link to={sports?.field_url_beyond}  onClick={smoothScroll} className={AcademicsStyle.btnLink}></Link>
                  }
                
              </div>
            </div>
          </div>
          <div className={'row g-0 ' + AcademicsStyle.row}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={outward?.field_upload_image_beyond?`${constants.Image_BASE_URL}${outward?.field_upload_image_beyond}`:sportsOutward2}  alt="Outward Bond" className='img-fluid w-100' />
              </figure>
            </div>
            
            <div className='col-xl-6'>
              
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">{outward?.field_title_beyond}</h3>
                 {parse(outward?.field_description_beyond)}
                </div>
                 {outward?.field_url_beyond && 
                  <Link to={outward?.field_url_beyond} onClick={smoothScroll} className={AcademicsStyle.btnLink}></Link>
                   } 
              </div>
             
            </div>
          </div>
         </div>
      </Container>
    </section>
    );
};
export default SportsOutward;