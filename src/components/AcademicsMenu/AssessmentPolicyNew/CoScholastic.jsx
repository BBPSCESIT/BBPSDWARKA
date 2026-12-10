import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import ourCounsellingPhilosophy from '../../../assets/images/ourCounsellingPhilosophy.webp';
import careerExploration from '../../../assets/images/careerExploration.jpg';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const CoScholastic = ({data}) => {
    const domainsData = data?.view_1 || []; 
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{data?.field_title_for_co_scholastic_do || 'Co-Scholastic Domains'}</h2>
            {parse(data?.field_description_for_co_scholas || '')}
        </div>
        <div className={'row'}>
            {domainsData && domainsData.length > 0 && 
                domainsData.map((item, index) => (
                    <div className={'col-lg-4 col-md-6 col-sm-12'}> 
                        <div className={AcademicsStyle.itemBlock}>
                            <figure className={AcademicsStyle.imgBlock}>
                                <img  src={`${constants.Image_BASE_URL}${item?.field_upload_icon_scholastic || ''}`} alt="Expert Lectures" className="img-fluid" />
                            </figure>
                            <div className={AcademicsStyle.contentBlock}>
                                <h3>{parse(item?.field_sub_title_scholastic || '')}</h3>
                                {parse(item?.field_description_scholastic || '')}
                            </div>
                        </div>
                    </div>
                    )
                )
            }
        </div>
      </Container>
    </section>
  );
};

export default CoScholastic;