import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const AcademicExcellence = ({ detail }) => {
  const imageUrl = detail?.field_upload_image_learning_stag
    ? `${constants.Image_BASE_URL}${detail.field_upload_image_learning_stag}`
    : '';

  return (
    <section
      className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div className="row align-items-center">
          
          <div className="col-lg-6">
            <div className={AcademicsStyle.contentBlock}>
              <div
                className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}
              >
                <h2 className="textBlack">
                  {detail?.field_title_for_academic_excelle}
                </h2>

                {detail?.field_description_for_academic_e &&
                  parse(detail.field_description_for_academic_e)}
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <figure className={AcademicsStyle.imgBlock}>
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={detail?.field_title_for_academic_excelle}
                  className="img-fluid"
                />
              )}
            </figure>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AcademicExcellence;