import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import interactiveLearning from '../../../assets/images/interactiveLearning.jpg';
import childCenteredApproach from '../../../assets/images/childCenteredApproach.jpg';
import holisticGrowth from '../../../assets/images/holisticGrowth.jpg';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const OurCorePillars = ({ details , pillartitle}) => {
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{pillartitle || "Our Core Pillars"}</h2>
        </div>
        <div className={'row'}>
            {details?.length > 0 && details.map((item, index) => (
            <div className={'col-lg-4 col-md-6 col-sm-12'}> 
                <div className={AcademicsStyle.itemBlock}>
                    <figure className={AcademicsStyle.imgBlock}>
                        <img  src={`${constants.Image_BASE_URL}${item?.field_upload_image_core_pillars}`} alt={parse(item?.field_title_core_pillars || '')} className="img-fluid" />
                    </figure>
                    <div className={AcademicsStyle.contentBlock}>
                        <h3>{parse(item?.field_title_core_pillars || '')}</h3>
                        <p>{parse(item?.field_description_core_pillars || '')}</p>
                    </div>
                </div>
            </div>
           
      
            ))}
            </div>
      </Container>
    </section>
  );
};

export default OurCorePillars;