import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import journeyRoadNew2 from '../../../assets/images/journeyRoadNew2.svg';

const TheFoundationImg = ({ foundationtitle, desc, imgfoundation,journytitle }) => {

  return (
    <>
      <section className={`${AboutStyle.theFoundation} ${CommonStyle.spaceTB}`}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">{foundationtitle}</h2>
            {desc}
             </div>
        </Container>
      </section>
      <section className={`${AboutStyle.journeyExcellence} ${CommonStyle.spaceTB}`}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">{journytitle}</h2>
          </div>
        </Container>
          <figure className={AboutStyle.journeyRoadNew}>
            <img
            src={imgfoundation}
            alt="Journey of Consistent Excellence"
            className="img-fluid w-100"
            />
          </figure>
      </section>
    </>
  );
};

export default TheFoundationImg;