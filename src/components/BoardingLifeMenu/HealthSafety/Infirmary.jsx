import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import infirmary from "../../../assets/images/infirmary.jpg";
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const Infirmary = ({data}) => {
  if (!data?.length) {return null; }
  return (
    <section className={'whiteBg healthSafetyBlock ' + BoardingStyle.healthSafetyBlock + ' ' + CommonStyle.spaceT}>
      <Container className={'containerBoxed'}>
        <div className={BoardingStyle.healthSafetyList + ' ' + CommonStyle.spaceB}>
          {data.map((item, index) => (
          <div className={BoardingStyle.itemBlock} key={index}>
            <h3>{parse(item.field_title_well_being)}</h3>
            <div className={'row ' + BoardingStyle.row}>
              <div className="col-lg-4">
                <figure className={BoardingStyle.imgBlock}><img className="img-fluid w-100" src={constants.Image_BASE_URL+""+item.field_upload_image_well_being} alt="Infirmary" /></figure>
              </div>
              <div className="col-lg-8">
                <div  className={BoardingStyle.contentBlock}>
                  {parse(item.field_description_well_being)}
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
export default Infirmary;