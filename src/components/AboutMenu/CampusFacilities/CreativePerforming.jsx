import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import creative1 from "../../../assets/images/creative1.svg";
import creative2 from "../../../assets/images/creative2.svg";
import creative3 from "../../../assets/images/creative3.svg";
import creative4 from "../../../assets/images/creative4.svg";
import creativeBg1 from "../../../assets/images/creativeBg1.jpg";
import creativeBg2 from "../../../assets/images/creativeBg2.jpg";
import creativeBg3 from "../../../assets/images/creativeBg3.jpg";
import creativeBg4 from "../../../assets/images/creativeBg4.jpg";
import parse from "html-react-parser";
import constants from '../../../services/constants.js';

const CreativePerforming = ({ title, description, items }) => {
    // console.log("CreativePerforming Props:", { title, description, items });
  if (!items?.length) return null;

  return (
    <section className={'yellowBg creativeBlock ' + AboutStyle.creativeBlock + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock + ' ' + AboutStyle.titleBlock}>
            <h2 className='textBlack'>{parse(title)}</h2>
            <p> {typeof description === "string" && parse(description)}</p>
        </div> 
        <div className='row'>
          {items.map((item, index) => (
 <div className="col-md-6">
            <div className={AboutStyle.itemBlock} style={{ backgroundImage: `url(${(constants.Image_BASE_URL + item.field_upload_image_studios)})` }}>
              <div className={AboutStyle.itemContent}>
                <img src={`${(constants.Image_BASE_URL + item.field_upload_image_studios)}`} alt="" className='img-fluid' />
                <h3>{parse(item.field_title_studios)}</h3>
                <p>{parse(item.field_details_studios)}</p>
               
              </div>
            </div>
          </div>
          ))}
         
         
          
         
          
        </div>
      </Container>
    </section>
    );
};
export default CreativePerforming;