import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import foundationEvalution from '../../../assets/images/foundationEvalution.webp';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const FoundationEvalution = ({data}) => {
  const foundationData = data || [];
  return (

    <section className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row align-items-center'}>
            <div className={'col-lg-6'}> 
                <figure className={AcademicsStyle.imgBlock}>
                    <img
                    src={`${constants.Image_BASE_URL}${foundationData?.field_upload_image_assessment || ''}`}
                    alt="Foundation Evaluation"
                    className="img-fluid"
                    />
                </figure>
            </div>
            <div className={'col-lg-6'}> 
                <div className={AcademicsStyle.contentBlock}>
                    <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                        <h2 className="textBlack">{foundationData?.field_subtitle_assessment || 'Foundation of Evaluation'}</h2>
                        {parse(foundationData?.body || '')}
                    </div>
                </div>
            </div>
        </div>
      </Container>
    </section>
  );
};

export default FoundationEvalution;