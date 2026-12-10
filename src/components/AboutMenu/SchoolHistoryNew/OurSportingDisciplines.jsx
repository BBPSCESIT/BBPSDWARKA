import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const OurThrivingCommunity = ({ title, desc, details }) => {
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${AcademicsStyle.keyAreasFocus} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{title}</h2>
            {desc}
        </div>
        <div className={'row'}>
            {details?.map((item, index) => (
            <div className={'col-lg-3 col-md-6 col-sm-12'}> 
                <div className={AcademicsStyle.itemBlock}>
                    <figure className={AcademicsStyle.imgBlock}>
                        <img  src={`${constants.Image_BASE_URL}${item.field_upload_image_thriving}`} alt={item.field_title_thriving} className="img-fluid" />
                    </figure>
                    <div className={AcademicsStyle.contentBlock}>
                        <h3>{item.field_title_thriving}</h3>
                       {parse(item.field_description_thriving)}
                    </div>
                </div>
            </div>
            ))}
          
        </div>
      </Container>
    </section>
  );
};

export default OurThrivingCommunity;