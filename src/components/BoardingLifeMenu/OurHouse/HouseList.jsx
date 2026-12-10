import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import shivajiHouse from "../../../assets/images/shivajiHouse.png";
import constants from '../../../services/constants';
import parse from 'html-react-parser';

const HouseList = ({lastview}) => {
  if (!lastview) {return null; }
  return (
    <section className={'whiteBg houseListBlock ' + BoardingStyle.houseListBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}> 
        <div className={'row justify-content-center ' + BoardingStyle.row}>
          {lastview.map((item, index) => (
              
          <div className={'col-lg-6 ' + BoardingStyle.col} key={index}>
            <div className={BoardingStyle.content}>
              <img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_icon_house} alt={parse(item.field_title_house)} />
              <h3>{parse(item.field_title_house)}</h3>
              <h4>{parse(item.field_sub_title_house)}</h4>
              <p>{parse(item.field_details_house)}</p>
            </div>
          </div>
          ))}
         
        </div>

      </Container>
    </section>
  );
};
export default HouseList;