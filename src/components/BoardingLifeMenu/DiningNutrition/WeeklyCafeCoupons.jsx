import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import constants from '../../../services/constants';
import parse from 'html-react-parser';

const WeeklyCafeCoupons = ({caretitle, caredesc}) => {
  if (!caretitle) {return null; }
  if (!caredesc) {return null;}
  return (
    <section className={'whiteBg weeklyCafeBlock ' + BoardingStyle.weeklyCafeBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={'yellowBg ' + BoardingStyle.weeklyCoupons}>
          <div className={CommonStyle.titleBlock + ' ' + BoardingStyle.titleBlock}>
            <h2 className='textBlack text-center'>{caretitle}</h2>
          </div>
          <ul>
            {caredesc.map((item, index) => (
              <li key={index}>
                <figure><img className="img-fluid" src={constants.Image_BASE_URL+""+item.field_upload_icon_coupons} alt={item.field_image_name_coupons} /></figure>
                <h3>{item.field_image_name_coupons && parse(item.field_image_name_coupons)}</h3>
              </li>
            ))}
          </ul>
        
         
       
        </div> 
      </Container>
    </section>
    );
};
export default WeeklyCafeCoupons;