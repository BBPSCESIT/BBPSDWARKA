import React, { useState, useEffect } from 'react';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser'
const MovementRestrictions = ({data,note}) => {
  const smoothScroll = () => {
      window.scroll({
        top: 0,
        left: 0,

      });
  }; 
  
  return (
    <section className={'lightGraySecBg academicSupportBlock ' +  AcademicsStyle.academicSupportBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={AcademicsStyle.academicList}> 
            {data?.slice(3, 5).map((item, index) => (
                <div className={'row g-0 ' + AcademicsStyle.row} key={index}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={`${constants.Image_BASE_URL}${item?.field_upload_image_rules_regulat}`} alt="" className='img-fluid w-100' />
              </figure>
            </div>
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">{item?.field_title_rules_regulations && parse(item.field_title_rules_regulations)}</h3>
                   {item.field_description_rules_regulati && parse(item.field_description_rules_regulati)}
                </div>
              </div>
            </div>
          </div>
            ))}
          
        </div>
        <div className="note"><strong>Note:</strong> {note}</div>
      </Container>
    </section>
    );
};
export default MovementRestrictions;