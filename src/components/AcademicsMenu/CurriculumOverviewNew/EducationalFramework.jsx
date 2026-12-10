import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';

import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const EducationalFramework = ({ eductionatitle, educationdesc, detailsview ,data}) => {

  return (

      <section className={`${AcademicsStyle.strategicAssessmentFocus} ${CommonStyle.spaceTB}`}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">{eductionatitle || "Educational Framework"}</h2>
          {educationdesc }
          </div>
          <div className={'row'}>
            {detailsview?.length > 0 && detailsview.map((item, index) => (
           
            <div
      key={index}
      className={`col-lg-6 ${AcademicsStyle[item?.field_css_class || 'whiteBox'] || ''}`}
    >
      {console.log("EducationalFramework item:",item?.field_title_educational ," ------- ", item?.field_css_class)}
      <div className={AcademicsStyle.contrentBlock}>
        <img
          src={`${constants.Image_BASE_URL}${item?.field_upload_icon_educational}`}
          alt={item?.field_title_educational || ''}
          className="img-fluid"
        />

        <h3>{parse(item?.field_title_educational || '')}</h3>

        {parse(item?.field_description_educational || '')}
      </div>
    </div>
           ))}
          </div>  
        </Container>
      </section>
  );
};

export default EducationalFramework;