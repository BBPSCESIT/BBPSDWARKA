import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import constants from '../../../services/constants';
import parse from 'html-react-parser';
const VisionMission = ({title,titledata,data}) => {
  if(!data) {
    return null;
  } 
  if(!titledata) {
    return null; 
  } 
  if(!title) {
    return null;
  }
  return (
    <section className={'visionMissionBlock ' + AboutStyle.visionMissionBlock + ' ' + CommonStyle.spaceTB} id="vision-mission"> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock}>
          <h2 className='textBlack'>{title}</h2>
        </div> 
        <ul className={AboutStyle.visionMissionList}>
          {titledata?.map((item, index) => (
            <li key={index}>{item.field_tab}</li>
          ))  }
          
        </ul>
        <div className={'visionMissionGrid ' + AboutStyle.visionMissionGrid}>
          {data?.map((item, index) => (
            <div key={index} className={'row ' + AboutStyle.row}>
              <div className="col-lg-4">
                <figure className={AboutStyle.imgBlock}>
                  <img src={`${ constants.Image_BASE_URL}${item?.field_upload_image_mi_vi}`} alt={item?.field_tab} className='w-100 img-fluid' />
                </figure>
              </div> 
               <div className="col-lg-8">
              <div className={AboutStyle.contentBlock}>
                <div className={AboutStyle.content}>
                    <h3>{item.field_title_mi_vi ? parse(item.field_title_mi_vi) : ''}</h3>
                   {item?.field_details_mi_vi ? parse(item.field_details_mi_vi) : ''}
                </div>
              </div>
            </div>  
            </div>))}       
         
        </div>
      </Container>
    </section>
    );
};
export default VisionMission;