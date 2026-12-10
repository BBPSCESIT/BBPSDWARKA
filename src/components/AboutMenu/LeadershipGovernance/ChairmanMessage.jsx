import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import { Link,useLocation } from 'react-router-dom';
import constants from '../../../services/constants';
import parse from 'html-react-parser';

const ChairmanMessage = ({ data }) => { 
  // console.log("Chairman Message Data:", data);
  const smoothScroll = () => {
      window.scroll({
        top: 0,
        left: 0,

      });
  }; 
  const location = useLocation();

useEffect(() => {
  if (!location.hash) return;

  const id = "section-" + location.hash.replace("#", "");

  let attempts = 0;

  const scrollToElement = () => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (attempts < 10) {
      attempts++;
      setTimeout(scrollToElement, 300);
    }
  };

  scrollToElement();
}, [location, data]);
  
  return (
    <section className={'whiteBg chairmanMessageBlock ' + AboutStyle.chairmanMessageBlock + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        {/* first array hide */}
        {data && (data.slice(1).map((item, index) => (
        <div className={'row align-items-center ' + AboutStyle.row} key={index} id={`section-${item.id}`}>
          <div className="col-lg-4">
            <figure className={AboutStyle.chairmanImg}>
              <img src={constants.Image_BASE_URL +""+ item?.field_upload_image_about} alt="Meenu Goswami" className='img-fluid' />
            </figure>
          </div>
          <div className="col-lg-8">
            <div className={AboutStyle.chairmanContent}>
                <h3 className='f40'>{parse(String(item?.field_title_about))}</h3>
                {parse(String(item?.field_description_about))}
                <div className={AboutStyle.chairmanSignature}>
                  <h4>{item?.field_name_about}</h4>
                  <span>{item?.field_profile_name_about}</span>
                </div>
            </div>
          </div>
        </div>
        )))}
       
        {/* <div className={'text-center ' + CommonStyle.actionBottom}>
            <Link to="/" onClick={smoothScroll} className={'btn ' + CommonStyle.buttonLine}>
                <span>Load More</span>
            </Link>
        </div>    */}
      </Container>
    </section>
    );
};
export default ChairmanMessage;