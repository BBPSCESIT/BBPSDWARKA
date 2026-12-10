import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import ourCounsellingPhilosophy from '../../../assets/images/ourCounsellingPhilosophy.webp';
import careerExploration from '../../../assets/images/careerExploration.jpg';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const CareerExplorationInitiatives = ( { data } ) => {
    const careerData = data?.view_2 || [];
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{parse(data?.field_title_for_career_explorati || '')}</h2>
            {parse(data?.field_description_for_career_exp || '')}
        </div>
        <div className={'row'}>
            {careerData && careerData.length > 0 &&
                careerData.map((item, index) => (
                    <div className={'col-lg-4 col-md-6 col-sm-12'}> 
                        <div className={AcademicsStyle.itemBlock}>
                            <figure className={AcademicsStyle.imgBlock}>
                                <img  
                                    src={`${constants.Image_BASE_URL}${item?.field_upload_image_exploration}`} 
                                    alt={parse(item?.field_title_exploration || '')} 
                                    className="img-fluid" 
                                />
                            </figure>
                            <div className={AcademicsStyle.contentBlock}>
                                <h3>{parse(item?.field_title_exploration || '')}</h3>
                                {parse(item?.field_description_exploration || '')}
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
      </Container>
    </section>
  );
};

export default CareerExplorationInitiatives;