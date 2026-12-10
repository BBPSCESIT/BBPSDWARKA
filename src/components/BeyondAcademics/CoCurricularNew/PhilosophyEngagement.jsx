import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const PhilosophyEngagement = ({ detail }) => {
  return (
    <section className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className="row align-items-center">
          
          <div className="col-lg-5">
            <figure className={AcademicsStyle.imgBlock}>
              <img
                src={`${constants.Image_BASE_URL}${detail?.field_upload_image_co_curricular}`}
                alt={detail?.field_title_for_first_section_en}
                className="img-fluid"
              />
            </figure>
          </div>

          <div className="col-lg-7">
            <div className={AcademicsStyle.contentBlock}>
              
              <div
                className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}
              >
                <h2 className="textBlack">
                  {detail?.field_title_for_first_section_en}
                </h2>

                {detail?.field_description_engagement &&
                  parse(detail.field_description_engagement)}
              </div>

              <div className={BeyondAcademicsStyle.globalCitizenry}>
                {detail?.view_1?.map((item, index) => (
                  <div
                    key={index}
                    className={BeyondAcademicsStyle.item}
                  >
                    <img
                      src={`${constants.Image_BASE_URL}${item.field_upload_icon_engagement}`}
                      alt={item.field_title_engagement}
                      className="img-fluid"
                    />

                    <h3>{item.field_title_engagement}</h3>

                    {item.field_description_engagement &&
                      parse(item.field_description_engagement)}
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default PhilosophyEngagement;