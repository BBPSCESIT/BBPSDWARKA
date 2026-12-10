import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css'; 
import Container from 'react-bootstrap/Container'; 
import constants from '../../../services/constants.js'; 
import parse from 'html-react-parser';

const usp = ({ data,title,subtitle }) => {
  if (!data?.length) {return null; }
  return ( 
    <section className={'whiteBg dormitoriesBlock ' + BoardingStyle.dormitoriesBlock + ' ' + BoardingStyle.uspBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'uspContainerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock}>
            <h2 className='textBlack'> {parse(title)}<br></br>  {parse(subtitle)}</h2>
        </div>
        <div className={BoardingStyle.dormitoriesList}>
            {data.map((item, index) => (
            <div className={'row g-0 ' + BoardingStyle.row} key={index}>
                <div className='col-lg-4'>
                    <div className={BoardingStyle.imgBlock}>
                        <span>{index+1}</span>
                        <div className={BoardingStyle.img}>
                            <img className="img-fluid" src={constants.Image_BASE_URL+""+item.field_upload_image_propositions} alt="" />
                        </div>
                    </div>
                </div>
                <div className='col-lg-8'>
                    <div  className={BoardingStyle.contentBlock}>
                        <div  className={BoardingStyle.content}>
                            <h3>{parse(item.field_tiltle_propositions)}</h3>
                           {parse(item.field_description_propositions)}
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
export default usp;