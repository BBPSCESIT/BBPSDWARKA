import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const ResilienceIntegrity = ({ resiliencetitle, resiliencesubtitle, resiliencedesc, resiliencedeatils }) => {
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{resiliencetitle }</h2>
            
            <p>{resiliencesubtitle}</p>
        </div>
        <div className={'row'}>
            {resiliencedeatils?.length > 0 && resiliencedeatils.map((item, index) => (
            <div className={'col-lg-3 col-md-6 col-sm-12'}> 
                <div className={AcademicsStyle.itemBlock}>
                    <figure className={AcademicsStyle.imgBlock}>
                        <img  src={constants.Image_BASE_URL + item.field_upload_image_integrity} alt={item.field_title_integrity} className="img-fluid" />
                    </figure>
                    <div className={AcademicsStyle.contentBlock}>
                        <h3>{item.field_title_integrity}</h3>
                        <p>{parse(item.field_description_integrity)}</p>
                    </div>
                </div>
            </div>
            ))}
           
        </div>
        <div className={`text-center mt-3 ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
          {resiliencedesc }
        </div>
      </Container>
    </section>
  );
};

export default ResilienceIntegrity;