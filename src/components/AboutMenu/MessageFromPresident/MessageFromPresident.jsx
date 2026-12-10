import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import presidentsPic from "../../../assets/images/presidentsPic.webp";

const MessageFromPresident = ({title,subtitle,description,mainimage}) => {
  
  return (
    <section className={'messageBlock ' + AboutStyle.messageBlock + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock + ' ' + AboutStyle.titleBlock}>
          <h2 className='textBlack'>{title}</h2>
          <h3>{subtitle}</h3>
        </div> 
        <div className={AboutStyle.presidentsBlock}>
          <figure className={AboutStyle.imgBlock}>
            <img src={mainimage} alt="Presidents" className='img-fluid' />
          </figure>
          <div className={AboutStyle.content}>
           {description}
          </div>
        </div>
      </Container>
    </section>
    );
};
export default MessageFromPresident;